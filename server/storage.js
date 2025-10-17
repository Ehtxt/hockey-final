const fs = require("fs").promises
const path = require("path")
const dataFile = path.join(__dirname, "data", "players.json")

async function load() {
  try {
    const raw = await fs.readFile(dataFile, "utf8")
    const list = JSON.parse(raw)
    return Array.isArray(list) ? list : []
  } catch (e) {
    return []
  }
}

async function save(players) {
  const text = JSON.stringify(players, null, 2)
  await fs.writeFile(dataFile, text, "utf8")
}

function makeId(players) {
  const ids = players.map(p => p.id || 0)
  const max = ids.length ? Math.max(...ids) : 0
  return max + 1
}

module.exports = { load, save, makeId }
