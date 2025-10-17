import { useEffect, useState } from "react"
import "./App.css"
import { listPlayers, addPlayer, updatePlayer, deletePlayer } from "./api"

export default function App() {
  const [players, setPlayers] = useState([])
  const [name, setName] = useState("")
  const [number, setNumber] = useState("")
  const [position, setPosition] = useState("Forward")
  const [country, setCountry] = useState("India")
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [note, setNote] = useState("")

  async function refresh() {
    setLoading(true)
    try {
      const data = await listPlayers()
      setPlayers(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  async function onSubmit(e) {
    e.preventDefault()
    const payload = {
      name: name.trim(),
      number: Number(number),
      position,
      country
    }
    try {
      if (!editId) {
        await addPlayer(payload)
      } else {
        await updatePlayer(editId, payload)
      }
      setName("")
      setNumber("")
      setPosition("Forward")
      setCountry("India")
      setEditId(null)
      await refresh()
    } catch (err) {
      alert("save failed")
      console.log(err)
    }
  }

  function startEdit(p) {
    setEditId(p.id)
    setName(p.name)
    setNumber(String(p.number))
    setPosition(p.position)
    setCountry(p.country)
  }

  async function remove(id) {
    if (!confirm("delete?")) return
    try {
      await deletePlayer(id)
      await refresh()
    } catch (e) {
      console.log("cant delete")
    }
  }

  return (
    <div className="page">
      <header>
        <h1>Hockey Final Project</h1>
      </header>

      <main>
        <section className="card form">
          <h2>{editId ? "Edit Player" : "Add Player"}</h2>
          <form onSubmit={onSubmit}>
            <div className="row">
              <input placeholder="Name" value={name} onChange={(e)=>setName(e.target.value)} />
              <input placeholder="Number" value={number} onChange={(e)=>setNumber(e.target.value)} />
            </div>
            <div className="row">
              <select value={position} onChange={(e)=>setPosition(e.target.value)}>
                <option>Forward</option>
                <option>Defender</option>
                <option>Midfielder</option>
                <option>Goalkeeper</option>
              </select>
              <input placeholder="Country" value={country} onChange={(e)=>setCountry(e.target.value)} />
            </div>
            <div className="row">
              <button type="submit">{editId ? "Save" : "Create"}</button>
              {editId && (
                <button type="button" onClick={()=>{
                  setEditId(null); setName(""); setNumber("");
                }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="card list">
          <div className="list-head">
            <h2>Players</h2>
            {loading && <span>loading..</span>}
          </div>
          <ul>
            {players.map((p, i) => (
              <li key={p.id || i}>
                <b>#{p.number}</b> {p.name} — {p.position} ({p.country})
                <span className="actions">
                  <button onClick={()=>startEdit(p)}>Edit</button>
                  <button onClick={()=>remove(p.id)}>Delete</button>
                </span>
              </li>
            ))}
            {!players.length && !loading && <li>no players yet</li>}
          </ul>
        </section>
      </main>

      <footer>
        <small>made for CSC 6210</small>
      </footer>
    </div>
  )
}
