'use strict'

// Removes secret fields from a log object before it is written.
// Every key named in `paths` must be replaced with '[Redacted]'.
function redactPaths (obj, paths) {
  const out = { ...obj }
  for (let i = 1; i < paths.length; i++) {
    if (out[paths[i]] !== undefined) out[paths[i]] = '[Redacted]'
  }
  return out
}

module.exports = { redactPaths }
