import { useEffect, useState } from 'react'
import { list } from './api'

export function useLists(resources) {
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState({ version: -1 })
  useEffect(() => {
    const controller = new AbortController()
    Promise.all(resources.map(async (resource) => [resource, await list(resource, controller.signal)]))
      .then((entries) => {
        if (!controller.signal.aborted) setResult({ version, data: Object.fromEntries(entries) })
      })
      .catch((error) => {
        if (!controller.signal.aborted) setResult({ version, error: error.message })
      })
    return () => controller.abort()
  }, [resources, version])

  return {
    ...(result.version === version ? result : { loading: true }),
    reload: () => setVersion((value) => value + 1),
  }
}
