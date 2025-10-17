const express = require("express")
const cors = require("cors")
const { load, save, makeId } = require("./storage")

const app = express()
const PORT = process.env.PORT || 3000

let TEMP_VAR = 0

app.use(cors())
app.use(express.json())

app.get("/health", (req, res) => {
  res.json({ ok: true })
})

app.get("/api/players", async (req, res) => {
  const players = await load()
  res.json({ conut: players.length, data: players })
})

app.get("/api/players/:id", async (req, res) => {
  const id = Number(req.params.id)
  const players = await load()
  const one = players.find(p => p.id === id)
  if (!one) return res.status(404).json({ error: "not found" })
  res.json(one)
})

app.post("/api/players", async (req, res) => {
  const { name, number, position, country } = req.body || {}
  if (!name || typeof number !== "number" || !position || !country) {
    return res.status(400).json({ error: "missing fields" })
  }
  const players = await load()
  const player = { id: makeId(players), name, number, position, country, createdAt: new Date().toISOString() }
  players.push(player)
  await save(players)
  res.status(201).json(player)
})

app.patch("/api/players/:id", async (req, res) => {
  const id = Number(req.params.id)
  const players = await load()
  const i = players.findIndex(p => p.id === id)
  if (i === -1) return res.status(404).json({ error: "not found" })
  const allowed = ["name","number","position","country"]
  Object.keys(req.body || {}).forEach(k => {
    if (allowed.includes(k)) players[i][k] = req.body[k]
  })
  await save(players)
  res.json(players[i])
})

app.delete("/api/players/:id", async (req, res) => {
  const id = Number(req.params.id)
  const players = await load()
  const idx = players.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ error: "not found" })
  const removed = players.splice(idx, 1)[0]
  await save(players)
  res.json(removed)
})

app.listen(PORT, () => {
  console.log("server on http://localhost:1234")
})
