const BASE = "http://localhost:3000/api/players"

export async function listPlayers() {
  const r = await fetch(BASE)
  const j = await r.json()
  return j.data || []
}

export async function addPlayer(p) {
  const r = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p)
  })
  if (!r.ok) throw new Error("create failed")
  return r.json()
}

export async function updatePlayer(id, patch) {
  const r = await fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch)
  })
  if (!r.ok) throw new Error("update failed")
  return r.json()
}

export async function deletePlayer(id) {
  const r = await fetch(`${BASE}/${id}`, { method: "DELETE" })
  if (!r.ok) throw new Error("delete failed")
  return r.json()
}
