import assert from 'node:assert/strict'
import { test } from 'node:test'

import { friendlyError } from './errors.ts'

// ErrorFallback renders friendlyError(error, FALLBACK). Route errors are typed
// `unknown`, so the translation must cope with anything a loader can throw and
// must never surface a raw backend message.
const FALLBACK = 'An unexpected error occurred. Please try again.'

test('known backend codes are translated for the error screen', () => {
  assert.equal(
    friendlyError(
      {
        code: '23P01',
        message: 'conflicting key value violates exclusion constraint',
      },
      FALLBACK,
    ),
    'That space is no longer available for the selected time.',
  )
  assert.equal(
    friendlyError(new Error('NOT_AUTHORIZED'), FALLBACK),
    'You do not have permission to do that.',
  )
})

test('raw messages and non-Error values fall back to a generic message', () => {
  for (const thrown of [
    new Error('relation "public.reservations" does not exist'),
    'a thrown string',
    null,
    undefined,
    42,
    { message: 12 },
  ]) {
    assert.equal(friendlyError(thrown, FALLBACK), FALLBACK)
  }
})
