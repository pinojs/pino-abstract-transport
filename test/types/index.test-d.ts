import build, { OnUnknown } from '../../index'
import { expectType } from 'tsd'
import { Transform } from 'stream'

/**
 * If enablePipelining is set to true, the function passed as an argument
 * must return a transform. The unknown event should be listened to on the
 * stream passed in the first argument.
 */
expectType<Transform>(build((source) => source, { enablePipelining: true }))

/**
 * If expectPinoConfig is set with enablePipelining, build returns a promise
 */
expectType<(Promise<Transform>)>(build((source) => source, { enablePipelining: true, expectPinoConfig: true }))

/**
 * If enablePipelining is not set the unknown event can be listened to on
 * the returned stream.
 */
expectType<Transform & OnUnknown>(build((source) => {}))

/**
 * If expectPinoConfig is set, build returns a promise
 */
expectType<(Promise<Transform & OnUnknown>)>(build((source) => {}, { expectPinoConfig: true }))

/**
 * build also accepts an async function
 */
expectType<Transform & OnUnknown>(build(async (source) => {}))

/**
 * timeKey and levelKey options can be set to customize metadata keys
 */
expectType<Transform & OnUnknown>(build((source) => {}, { timeKey: 'timestamp' }))
expectType<Transform & OnUnknown>(build((source) => {}, { levelKey: 'severity' }))
expectType<Transform & OnUnknown>(build((source) => {}, { timeKey: 'timestamp', levelKey: 'severity' }))

/**
 * flush option accepts callback and async functions
 */
expectType<Transform & OnUnknown>(build((source) => {}, { flush (cb) { cb() } }))
expectType<Transform & OnUnknown>(build((source) => {}, { async flush () {} }))
expectType<Transform>(build((source) => source, { enablePipelining: true, async flush () {} }))
