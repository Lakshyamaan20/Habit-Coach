const BASE = '/api'

/**
 * Saves profile + habits to the backend. This is the seam Phase 3 (AI Weekly
 * Insights) will build on. It's optional in Phase 1 — if the server isn't
 * running, we just log a warning and keep going on localStorage alone.
 */
export async function syncProfile(payload) {
  try {
    const res = await fetch(`${BASE}/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!res.ok) throw new Error(`Request failed with ${res.status}`)
    return await res.json()
  } catch (err) {
    console.warn('[habit-coach] Backend not reachable — saved locally only.', err.message)
    return null
  }
}

export async function fetchHealth() {
  try {
    const res = await fetch(`${BASE}/health`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}
