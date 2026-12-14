const baseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/+$/, '')

export async function request(path, { method = 'GET', data, signal } = {}) {
  let response
  try {
    response = await fetch(baseUrl + path, {
      method,
      signal,
      ...(data && {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new Error('Não foi possível conectar à API. Verifique se o servidor está rodando.')
  }

  const body = await response.json().catch(() => null)
  if (!response.ok) throw new Error(body?.erro || `A API retornou o erro HTTP ${response.status}.`)
  if (body === null) throw new Error('A API retornou uma resposta inválida.')
  return body
}

export async function list(resource, signal) {
  const records = await request('/' + resource, { signal })
  if (!Array.isArray(records)) throw new Error('A API retornou uma lista inválida.')
  return records
}
