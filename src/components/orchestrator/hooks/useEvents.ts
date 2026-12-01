import type { getArticulationState } from '@inseefr/lunatic'

import { usePostEvents } from '@/api/10-events'
import {
  type LeafStatesUpdatedEvent,
  LeafStatesUpdatedEventType,
  type MultimodeMovedEvent,
  type MultimodeMovedEventType,
  type PostEventsBody,
  type QuestionnaireEvent,
  QuestionnaireEventType,
} from '@/models/api'
import type { Interrogation } from '@/models/interrogation'
import type { LunaticPageTag } from '@/models/lunaticType.ts'
import { hasMultimode } from '@/utils/env.ts'

import { useCallbackOnValueChange } from './useCallbackOnValueChange.ts'

/**
 * Build the body expected by the events API.
 *
 * Every event is attached to the `QUESTIONNAIRE` aggregate, has its own
 * correlation id and is sent with the `CAWI` mode (the only collect mode
 * handled by this application).
 */
export function buildEvent<T extends PostEventsBody>(
  eventType: T['eventType'],
  payload: Omit<T['payload'], 'mode'>,
): T {
  return {
    eventType,
    correlationId: globalThis.crypto.randomUUID(),
    aggregateType: 'QUESTIONNAIRE',
    payload: { ...payload, mode: 'CAWI' },
  } as T
}

/**
 * Trigger events when specific operations happens during interrogation
 */
export function useEvents(
  interrogation: Interrogation,
  getLeafStatesData: () => ReturnType<typeof getArticulationState>,
  pageTag: LunaticPageTag,
  getChangedData: (reset: boolean) => Record<string, unknown>,
) {
  // Disable events api if multimode is not enabled
  if (!hasMultimode()) {
    return
  }

  /* eslint-disable react-hooks/rules-of-hooks */
  const { mutate, mutateAsync } = usePostEvents()

  // Send an event when multimode state changes
  useCallbackOnValueChange(
    interrogation.stateData?.multimode?.state ?? null,
    (multimodeState) => {
      if (!multimodeState || !interrogation.id) {
        return
      }
      // IS_MOVED -> MULTIMODE_MOVED, IS_SPLIT -> MULTIMODE_SPLIT
      const eventType = multimodeState.replace(
        'IS_',
        'MULTIMODE_',
      ) as MultimodeMovedEventType
      mutate({
        data: buildEvent<MultimodeMovedEvent>(eventType, {
          interrogationId: interrogation.id,
        }),
      })
    },
  )

  // Send an event when leafStates changes
  useCallbackOnValueChange(
    interrogation.stateData?.leafStates,
    (leafStates) => {
      if (!leafStates || !interrogation.id) {
        return
      }

      // Inject cell data inside the leafStates
      const data = getLeafStatesData()
      const leafStatesWithCells = leafStates.map((leafState, index) => {
        return {
          ...leafState,
          cells: data.items[index].cells,
        }
      })

      mutate({
        data: buildEvent<LeafStatesUpdatedEvent>(
          LeafStatesUpdatedEventType.LEAF_STATES_UPDATED,
          {
            interrogationId: interrogation.id,
            leafStates: leafStatesWithCells,
          },
        ),
      })
    },
  )

  // Send an event when data change between pages
  useCallbackOnValueChange(pageTag, () => {
    // Changed data must not be reset here: the orchestrator reads them on the
    // same page change to persist them, and resets them once the save succeeded.
    const changedData = getChangedData(false) as {
      COLLECTED: Record<string, unknown>
    }
    // No data were changed between pages
    if (Object.keys(changedData.COLLECTED).length === 0 || !interrogation.id) {
      return
    }

    mutate({
      data: buildEvent<QuestionnaireEvent>(
        QuestionnaireEventType.QUESTIONNAIRE_UPDATED,
        { interrogationId: interrogation.id },
      ),
    })
  })

  // Send an event when the interrogation state changes
  useCallbackOnValueChange(interrogation.stateData?.state, (state) => {
    // VALIDATED is sent explicitly by `triggerValidatedEvent`, since the local
    // state is not updated when the questionnaire is validated
    if (!state || state === 'VALIDATED' || !interrogation.id) {
      return
    }
    mutate({
      data: buildEvent<QuestionnaireEvent>(
        `QUESTIONNAIRE_${state}` as QuestionnaireEventType,
        { interrogationId: interrogation.id },
      ),
    })
  })

  /**
   * Send the `QUESTIONNAIRE_VALIDATED` event. Errors are swallowed so that a
   * failure of the events API never blocks the questionnaire validation.
   */
  const triggerValidatedEvent = async () => {
    if (!interrogation.id) {
      return
    }
    try {
      await mutateAsync({
        data: buildEvent<QuestionnaireEvent>(
          QuestionnaireEventType.QUESTIONNAIRE_VALIDATED,
          { interrogationId: interrogation.id },
        ),
      })
    } catch (error) {
      console.warn('Failed to send QUESTIONNAIRE_VALIDATED event', error)
    }
  }

  return { triggerValidatedEvent }
}
