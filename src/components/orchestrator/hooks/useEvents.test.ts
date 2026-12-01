import { renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

import type { Interrogation } from '@/models/interrogation'
import type { LunaticGetArticulationState } from '@/models/lunaticType'
import type { StateData } from '@/models/stateData'

import { buildEvent, useEvents } from './useEvents'

const mutate = vi.fn()
const mutateAsync = vi.fn()

vi.mock('@/api/10-events', () => ({
  usePostEvents: () => ({ mutate, mutateAsync }),
}))

const stateData: StateData = {
  state: 'INIT',
  date: 1,
  currentPage: '1',
}

const baseInterrogation: Interrogation = {
  id: 'interrogation-id',
  questionnaireId: 'qid',
  stateData,
}

const getLeafStatesData = vi.fn((): LunaticGetArticulationState => ({
  items: [
    { cells: [{ label: 'Prénom', value: 'Alice' }], progress: 0, page: '1' },
  ],
}))

function renderUseEvents({
  interrogation = baseInterrogation,
  pageTag = '1',
  getChangedData = () => ({ COLLECTED: {} }),
}: {
  interrogation?: Interrogation
  pageTag?: string
  getChangedData?: (reset: boolean) => Record<string, unknown>
} = {}) {
  return renderHook(
    (props) =>
      useEvents(
        props.interrogation,
        getLeafStatesData,
        props.pageTag as '1',
        getChangedData,
      ),
    { initialProps: { interrogation, pageTag } },
  )
}

const expectedEnvelope = {
  correlationId: expect.any(String),
  aggregateType: 'QUESTIONNAIRE',
}

describe('buildEvent', () => {
  test('wraps the payload with the event metadata and the CAWI mode', () => {
    const event = buildEvent('QUESTIONNAIRE_UPDATED', {
      interrogationId: 'id',
    })

    expect(event).toStrictEqual({
      eventType: 'QUESTIONNAIRE_UPDATED',
      correlationId: expect.any(String),
      aggregateType: 'QUESTIONNAIRE',
      payload: { interrogationId: 'id', mode: 'CAWI' },
    })
  })

  test('generates a new correlation id for each event', () => {
    const first = buildEvent('QUESTIONNAIRE_INIT', { interrogationId: 'id' })
    const second = buildEvent('QUESTIONNAIRE_INIT', { interrogationId: 'id' })

    expect(first.correlationId).not.toBe(second.correlationId)
  })
})

describe('useEvents', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.clearAllMocks()
  })

  test('is disabled when multimode is not enabled', () => {
    vi.stubEnv('VITE_MULTIMODE_ENABLED', 'false')

    const { result, rerender } = renderUseEvents()
    rerender({
      interrogation: {
        ...baseInterrogation,
        stateData: { ...stateData, state: 'COMPLETED' },
      },
      pageTag: '2',
    })

    expect(result.current).toBeUndefined()
    expect(mutate).not.toHaveBeenCalled()
  })

  describe('with multimode enabled', () => {
    beforeEach(() => {
      vi.stubEnv('VITE_MULTIMODE_ENABLED', 'true')
    })

    test('does not send any event on first render', () => {
      renderUseEvents()

      expect(mutate).not.toHaveBeenCalled()
    })

    test('sends a questionnaire event when the state changes', () => {
      const { rerender } = renderUseEvents()

      rerender({
        interrogation: {
          ...baseInterrogation,
          stateData: { ...stateData, state: 'COMPLETED' },
        },
        pageTag: '1',
      })

      expect(mutate).toHaveBeenCalledOnce()
      expect(mutate).toHaveBeenCalledWith({
        data: {
          ...expectedEnvelope,
          eventType: 'QUESTIONNAIRE_COMPLETED',
          payload: { interrogationId: 'interrogation-id', mode: 'CAWI' },
        },
      })
    })

    test('does not send the VALIDATED event on state change', () => {
      const { rerender } = renderUseEvents()

      rerender({
        interrogation: {
          ...baseInterrogation,
          stateData: { ...stateData, state: 'VALIDATED' },
        },
        pageTag: '1',
      })

      expect(mutate).not.toHaveBeenCalled()
    })

    test('sends a multimode event when the multimode state changes', () => {
      const { rerender } = renderUseEvents()

      rerender({
        interrogation: {
          ...baseInterrogation,
          stateData: {
            ...stateData,
            multimode: { state: 'IS_MOVED', date: 2 },
          },
        },
        pageTag: '1',
      })

      expect(mutate).toHaveBeenCalledWith({
        data: {
          ...expectedEnvelope,
          eventType: 'MULTIMODE_MOVED',
          payload: { interrogationId: 'interrogation-id', mode: 'CAWI' },
        },
      })
    })

    test('sends a leaf states event with cells when leaf states change', () => {
      const { rerender } = renderUseEvents()

      rerender({
        interrogation: {
          ...baseInterrogation,
          stateData: {
            ...stateData,
            leafStates: [{ state: 'INIT', date: 2 }],
          },
        },
        pageTag: '1',
      })

      expect(mutate).toHaveBeenCalledWith({
        data: {
          ...expectedEnvelope,
          eventType: 'QUESTIONNAIRE_LEAF_STATES_UPDATED',
          payload: {
            interrogationId: 'interrogation-id',
            mode: 'CAWI',
            leafStates: [
              {
                state: 'INIT',
                date: 2,
                cells: [{ label: 'Prénom', value: 'Alice' }],
              },
            ],
          },
        },
      })
    })

    test('sends an updated event on page change when data changed, without resetting changed data', () => {
      const getChangedData = vi.fn(() => ({
        COLLECTED: { Q1: { COLLECTED: 'value' } },
      }))
      const { rerender } = renderUseEvents({ getChangedData })

      rerender({ interrogation: baseInterrogation, pageTag: '2' })

      expect(getChangedData).toHaveBeenCalledWith(false)
      expect(mutate).toHaveBeenCalledWith({
        data: {
          ...expectedEnvelope,
          eventType: 'QUESTIONNAIRE_UPDATED',
          payload: { interrogationId: 'interrogation-id', mode: 'CAWI' },
        },
      })
    })

    test('does not send an updated event on page change when no data changed', () => {
      const { rerender } = renderUseEvents()

      rerender({ interrogation: baseInterrogation, pageTag: '2' })

      expect(mutate).not.toHaveBeenCalled()
    })

    test('does not send events without interrogation id', () => {
      const interrogation = { ...baseInterrogation, id: '' }
      const { rerender } = renderUseEvents({ interrogation })

      rerender({
        interrogation: {
          ...interrogation,
          stateData: { ...stateData, state: 'COMPLETED' },
        },
        pageTag: '1',
      })

      expect(mutate).not.toHaveBeenCalled()
    })

    describe('triggerValidatedEvent', () => {
      test('sends the VALIDATED event', async () => {
        const { result } = renderUseEvents()

        await result.current?.triggerValidatedEvent()

        expect(mutateAsync).toHaveBeenCalledWith({
          data: {
            ...expectedEnvelope,
            eventType: 'QUESTIONNAIRE_VALIDATED',
            payload: { interrogationId: 'interrogation-id', mode: 'CAWI' },
          },
        })
      })

      test('does not throw when the events API fails', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
        mutateAsync.mockRejectedValueOnce(new Error('network error'))
        const { result } = renderUseEvents()

        await expect(
          result.current?.triggerValidatedEvent(),
        ).resolves.toBeUndefined()
        expect(warn).toHaveBeenCalled()
        warn.mockRestore()
      })

      test('does nothing without interrogation id', async () => {
        const { result } = renderUseEvents({
          interrogation: { ...baseInterrogation, id: '' },
        })

        await result.current?.triggerValidatedEvent()

        expect(mutateAsync).not.toHaveBeenCalled()
      })
    })
  })
})
