'use strict'

const build = require('../..')

module.exports = async function (threadStreamOpts) {
  const { port, asyncFlush = false, delayMs = 20 } = threadStreamOpts
  const buffer = []

  const flushOpts = asyncFlush
    ? {
        async flush () {
          await new Promise((resolve) => setTimeout(resolve, delayMs))
          while (buffer.length > 0) {
            port.postMessage({ data: buffer.shift() })
          }
        }
      }
    : {
        flush (cb) {
          setTimeout(() => {
            while (buffer.length > 0) {
              port.postMessage({ data: buffer.shift() })
            }
            cb()
          }, delayMs)
        }
      }

  return build(function (source) {
    source.on('data', function (line) {
      buffer.push(line)
    })
  }, flushOpts)
}
