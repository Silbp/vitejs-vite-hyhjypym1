import { useState, useEffect } from 'react'
import { supabase } from './supabase'

const brand = "#1A1A2E"
const accent = "#E94560"
const accentSoft = "#FF6B8A"
const tealColor = "#0F9B8E"
const goldColor = "#F5A623"
const purpleColor = "#7C5CBF"
const blueColor = "#378ADD"
const w100 = "#fff"
const w60 = "rgba(255,255,255,0.6)"
const w40 = "rgba(255,255,255,0.4)"
const w15 = "rgba(255,255,255,0.15)"
const w08 = "rgba(255,255,255,0.08)"
const borderCol = "rgba(255,255,255,0.12)"

const MEMBER_COLORS = [tealColor, purpleColor, accent, goldColor, blueColor, "#E24B4A", "#1D9E75"]

function Avatar({ name, color, size = 32 }: { name: string, color: string, size?: number }) {
  const initials = name.slice(0, 2).toUpperCase()
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: color,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: size * 0.35, fontWeight: 500, color: "#fff", flexShrink: 0
    }}>
      {initials}
    </div>
  )
}

function Badge({ children, color = "neutral" }: { children: any, color?: string }) {
  const styles: any = {
    neutral: { bg: w15, c: w100 },
    accent:  { bg: accent, c: "#fff" },
    teal:    { bg: "rgba(15,155,142,0.35)", c: "#7ffff4" },
    purple:  { bg: "rgba(124,92,191,0.35)", c: "#d4b8ff" },
    danger:  { bg: "rgba(233,69,96,0.35)",  c: "#ffb3c1" },
    warning: { bg: "rgba(245,166,35,0.35)", c: "#ffe5a0" },
    success: { bg: "rgba(15,155,142,0.35)", c: "#7ffff4" },
  }
  const s = styles[color] || styles.neutral
  return (
    <span style={{ background: s.bg, color: s.c, fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 20, whiteSpace: "nowrap" }}>
      {children}
    </span>
  )
}

function Card({ children, style = {}, onClick }: { children: any, style?: any, onClick?: any }) {
  return (
    <div onClick={onClick} style={{ background: w08, borderRadius: 14, border: "0.5px solid " + borderCol, padding: "14px 16px", ...style }}>
      {children}
    </div>
  )
}

function SecLabel({ children }: { children: any }) {
  return <div style={{ color: w60, fontSize: 12, fontWeight: 500, marginBottom: 8, letterSpacing: "0.04em" }}>{children}</div>
}

function daysUntil(s: string) {
  return Math.max(0, Math.round((new Date(s).getTime() - new Date().getTime()) / 86400000))
}

// ─── AUTH SCREEN ───────────────────────────────────────────────────────────────
function AuthScreen({ onAuth }: { onAuth: () => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    setError(''); setLoading(true)
    if (mode === 'signup') {
      const { data, error: err } = await supabase.auth.signUp({ email, password })
      if (err) { setError(err.message); setLoading(false); return }
      if (data.user) {
        const color = MEMBER_COLORS[Math.floor(Math.random() * MEMBER_COLORS.length)]
        await supabase.from('profiles').insert({ id: data.user.id, name, color, initials: name.slice(0,2).toUpperCase() })
        onAuth()
      }
    } else {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password })
      if (err) { setError(err.message); setLoading(false); return }
      onAuth()
    }
    setLoading(false)
  }

  return (
    <div style={{ background: brand, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>✈️</div>
          <div style={{ color: w100, fontSize: 26, fontWeight: 500 }}>Famplan</div>
          <div style={{ color: w60, fontSize: 14, marginTop: 4 }}>Ferie for hele familien</div>
        </div>
        <Card>
          <div style={{ display: "flex", marginBottom: 20, background: w15, borderRadius: 10, padding: 3 }}>
            {(['login', 'signup'] as const).map(m => (
              <button key={m} onClick={() => setMode(m)} style={{
                flex: 1, border: "none", cursor: "pointer", borderRadius: 8, padding: "8px 0",
                background: mode === m ? accent : "transparent", color: w100, fontSize: 14, fontWeight: mode === m ? 500 : 400
              }}>
                {m === 'login' ? 'Logg inn' : 'Registrer'}
              </button>
            ))}
          </div>
          {mode === 'signup' && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: w60, fontSize: 12, marginBottom: 4 }}>Navn</div>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Ditt navn"
                style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "10px 12px", color: w100, fontSize: 14, outline: "none" }} />
            </div>
          )}
          <div style={{ marginBottom: 12 }}>
            <div style={{ color: w60, fontSize: 12, marginBottom: 4 }}>E-post</div>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="din@epost.no" type="email"
              style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "10px 12px", color: w100, fontSize: 14, outline: "none" }} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ color: w60, fontSize: 12, marginBottom: 4 }}>Passord</div>
            <input value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password"
              style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "10px 12px", color: w100, fontSize: 14, outline: "none" }} />
          </div>
          {error && <div style={{ color: "#ffb3c1", fontSize: 13, marginBottom: 12 }}>{error}</div>}
          <button onClick={handleSubmit} disabled={loading} style={{
            width: "100%", padding: "13px", borderRadius: 10, border: "none",
            background: loading ? w15 : accent, color: "#fff", fontSize: 15, fontWeight: 500, cursor: loading ? "not-allowed" : "pointer"
          }}>
            {loading ? "Laster…" : mode === 'login' ? 'Logg inn' : 'Opprett konto'}
          </button>
        </Card>
      </div>
    </div>
  )
}

// ─── BOTTOM NAV ────────────────────────────────────────────────────────────────
function BottomNav({ active, setView }: { active: string, setView: (v: string) => void }) {
  const items = [
    { id: "home", icon: "⌂", label: "Hjem" },
    { id: "trips", icon: "✈", label: "Turer" },
    { id: "tasks", icon: "✓", label: "Oppgaver" },
    { id: "ai", icon: "✦", label: "AI" },
    { id: "profile", icon: "◎", label: "Meg" },
  ]
  return (
    <div style={{ display: "flex", borderTop: "0.5px solid " + borderCol, background: brand, padding: "8px 0 14px" }}>
      {items.map(it => (
        <button key={it.id} onClick={() => setView(it.id)}
          style={{ flex: 1, border: "none", background: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 0" }}>
          <span style={{ fontSize: 20, lineHeight: 1, color: active === it.id ? accent : w40 }}>{it.icon}</span>
          <span style={{ fontSize: 10, color: active === it.id ? accent : w40, fontWeight: active === it.id ? 500 : 400 }}>{it.label}</span>
        </button>
      ))}
    </div>
  )
}

// ─── HOME SCREEN ───────────────────────────────────────────────────────────────
function HomeScreen({ setView, setActiveTrip, profile, trips, tasks }: any) {
  const next = trips[0]
  const myTasks = tasks.filter((t: any) => !t.done && t.assignee_id === profile?.id).slice(0, 3)
  const doneTasks = tasks.filter((t: any) => t.done).length

  return (
    <div style={{ background: brand, minHeight: 640, padding: "20px 16px 8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <div style={{ color: w60, fontSize: 13 }}>Hei, {profile?.name} 👋</div>
          <div style={{ color: w100, fontSize: 20, fontWeight: 500, marginTop: 2 }}>Din familie reiser snart</div>
        </div>
        <div onClick={() => setView("notif")} style={{ width: 38, height: 38, borderRadius: "50%", background: w15, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 18 }}>🔔</div>
      </div>

      {next ? (
        <Card style={{ marginBottom: 16, cursor: "pointer" }} onClick={() => { setActiveTrip(next); setView("tripDetail") }}>
          <Badge color="teal">Neste tur</Badge>
          <div style={{ color: w100, fontSize: 17, fontWeight: 500, marginTop: 6 }}>{next.name}</div>
          <div style={{ color: w60, fontSize: 13, marginTop: 2 }}>{next.destination}</div>
          <div style={{ display: "flex", gap: 20, marginTop: 14 }}>
            <div><div style={{ color: w100, fontSize: 24, fontWeight: 500 }}>{daysUntil(next.start_date)}</div><div style={{ color: w40, fontSize: 11 }}>dager igjen</div></div>
            <div><div style={{ color: w100, fontSize: 24, fontWeight: 500 }}>{trips.length}</div><div style={{ color: w40, fontSize: 11 }}>turer planlagt</div></div>
            <div><div style={{ color: w100, fontSize: 24, fontWeight: 500 }}>{doneTasks}/{tasks.length}</div><div style={{ color: w40, fontSize: 11 }}>oppgaver</div></div>
          </div>
        </Card>
      ) : (
        <Card style={{ marginBottom: 16, textAlign: "center", padding: "24px 16px" }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>✈️</div>
          <div style={{ color: w100, fontWeight: 500 }}>Ingen turer planlagt ennå</div>
          <div style={{ color: w60, fontSize: 13, marginTop: 4 }}>Gå til Turer for å planlegge første tur</div>
        </Card>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <SecLabel>Mine oppgaver</SecLabel>
        <span style={{ fontSize: 13, color: accentSoft, cursor: "pointer" }} onClick={() => setView("tasks")}>Se alle →</span>
      </div>
      {myTasks.length === 0
        ? <div style={{ color: w40, fontSize: 13, marginBottom: 16 }}>Ingen åpne oppgaver 🎉</div>
        : myTasks.map((task: any) => {
          const dl = daysUntil(task.deadline)
          return (
            <Card key={task.id} style={{ marginBottom: 8, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: w100 }}>{task.title}</div>
                <div style={{ fontSize: 12, color: w60, marginTop: 2 }}>{task.trip_name}</div>
              </div>
              <Badge color={dl < 7 ? "danger" : "warning"}>{"om " + dl + "d"}</Badge>
            </Card>
          )
        })
      }
    </div>
  )
}

// ─── TRIPS SCREEN ──────────────────────────────────────────────────────────────
function TripsScreen({ setView, setActiveTrip, trips, tasks, onTripCreated }: any) {
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState({ name: '', destination: '', start_date: '', end_date: '', budget: '', cover: '✈️' })
  const [loading, setLoading] = useState(false)
  const covers = ['✈️','🏖️','🏔️','🌊','🏕️','🏙️','🚢','🌴']

  async function createTrip() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data, error } = await supabase.from('trips').insert({
      name: form.name, destination: form.destination,
      start_date: form.start_date, end_date: form.end_date,
      budget: parseInt(form.budget) || 0, cover: form.cover,
      created_by: user.id, status: 'planning'
    }).select().single()
    if (!error && data) {
      await supabase.from('trip_members').insert({ trip_id: data.id, user_id: user.id })
      onTripCreated()
      setCreating(false)
      setForm({ name: '', destination: '', start_date: '', end_date: '', budget: '', cover: '✈️' })
    }
    setLoading(false)
  }

  if (creating) return (
    <div style={{ background: brand, minHeight: 640, padding: "20px 16px" }}>
      <button onClick={() => setCreating(false)} style={{ border: "none", background: "none", color: w60, fontSize: 14, cursor: "pointer", padding: 0, marginBottom: 16 }}>← Tilbake</button>
      <div style={{ color: w100, fontSize: 20, fontWeight: 500, marginBottom: 20 }}>Planlegg ny tur</div>
      <div style={{ marginBottom: 14 }}>
        <SecLabel>Ikon</SecLabel>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {covers.map(c => (
            <button key={c} onClick={() => setForm(f => ({ ...f, cover: c }))}
              style={{ fontSize: 24, padding: "6px 10px", borderRadius: 10, border: form.cover === c ? "2px solid " + accent : "0.5px solid " + borderCol, background: form.cover === c ? "rgba(233,69,96,0.15)" : w08, cursor: "pointer" }}>
              {c}
            </button>
          ))}
        </div>
      </div>
      {[["Navn på tur", "name", "F.eks. Påsketur 2026", "text"],
        ["Destinasjon", "destination", "F.eks. Spania", "text"],
        ["Avreise", "start_date", "", "date"],
        ["Hjemkomst", "end_date", "", "date"],
        ["Budsjett (kr totalt)", "budget", "F.eks. 80000", "number"]
      ].map(([label, field, placeholder, type]) => (
        <div key={field} style={{ marginBottom: 14 }}>
          <SecLabel>{label}</SecLabel>
          <input value={(form as any)[field]} onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
            placeholder={placeholder} type={type}
            style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "10px 12px", color: w100, fontSize: 14, outline: "none" }} />
        </div>
      ))}
      <button onClick={createTrip} disabled={loading || !form.name}
        style={{ width: "100%", padding: "13px", borderRadius: 10, border: "none", background: form.name ? accent : w15, color: "#fff", fontSize: 15, fontWeight: 500, cursor: form.name ? "pointer" : "not-allowed", marginTop: 8 }}>
        {loading ? "Oppretter…" : "Opprett tur"}
      </button>
    </div>
  )

  return (
    <div style={{ background: brand, minHeight: 640 }}>
      <div style={{ padding: "20px 20px 16px" }}>
        <div style={{ color: w60, fontSize: 13 }}>Oversikt</div>
        <div style={{ color: w100, fontSize: 20, fontWeight: 500, marginTop: 2 }}>Alle turer</div>
      </div>
      <div style={{ padding: "0 16px 16px" }}>
        {trips.map((trip: any) => {
          const tripTasks = tasks.filter((t: any) => t.trip_id === trip.id)
          const done = tripTasks.filter((t: any) => t.done).length
          const total = tripTasks.length
          return (
            <Card key={trip.id} style={{ marginBottom: 12, cursor: "pointer" }} onClick={() => { setActiveTrip(trip); setView("tripDetail") }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 28 }}>{trip.cover}</div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 500, color: w100 }}>{trip.name}</div>
                    <div style={{ fontSize: 12, color: w60, marginTop: 1 }}>{trip.destination}</div>
                  </div>
                </div>
                <Badge color={trip.status === "ai_pending" ? "purple" : "teal"}>
                  {trip.status === "ai_pending" ? "AI klar" : "Planlegging"}
                </Badge>
              </div>
              <div style={{ display: "flex", gap: 14, marginBottom: total > 0 ? 10 : 0, flexWrap: "wrap" }}>
                {[["Avreise", trip.start_date], ["Dager igjen", daysUntil(trip.start_date) + "d"], ["Budsjett", (trip.budget/1000).toFixed(0) + "k kr"]].map(pair => (
                  <div key={pair[0]}>
                    <div style={{ fontSize: 11, color: w40 }}>{pair[0]}</div>
                    <div style={{ fontSize: 13, color: w100 }}>{pair[1]}</div>
                  </div>
                ))}
              </div>
              {total > 0 && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: w40 }}>Oppgaver</span>
                    <span style={{ fontSize: 11, color: w40 }}>{done}/{total}</span>
                  </div>
                  <div style={{ background: w15, borderRadius: 4, height: 4 }}>
                    <div style={{ width: Math.round(done / total * 100) + "%", height: "100%", borderRadius: 4, background: tealColor }} />
                  </div>
                </div>
              )}
            </Card>
          )
        })}
        <button onClick={() => setCreating(true)}
          style={{ width: "100%", padding: "13px", borderRadius: 12, border: "1px dashed rgba(255,255,255,0.2)", background: "transparent", color: w60, fontSize: 14, cursor: "pointer" }}>
          + Planlegg ny tur
        </button>
      </div>
    </div>
  )
}

// ─── TRIP DETAIL ───────────────────────────────────────────────────────────────
function TripDetailScreen({ trip, setView, tasks, members, profile, onTaskUpdated }: any) {
  const [tab, setTab] = useState("oversikt")
  const [addingTask, setAddingTask] = useState(false)
  const [taskForm, setTaskForm] = useState({ title: '', assignee_id: '', deadline: '' })
  const tripTasks = tasks.filter((t: any) => t.trip_id === trip.id)
  const done = tripTasks.filter((t: any) => t.done).length

  async function addTask() {
    await supabase.from('tasks').insert({ trip_id: trip.id, title: taskForm.title, assignee_id: taskForm.assignee_id || null, deadline: taskForm.deadline || null, done: false })
    setTaskForm({ title: '', assignee_id: '', deadline: '' })
    setAddingTask(false)
    onTaskUpdated()
  }

  async function toggleTask(task: any) {
    await supabase.from('tasks').update({ done: !task.done }).eq('id', task.id)
    onTaskUpdated()
  }

  return (
    <div style={{ background: brand, minHeight: 640 }}>
      <div style={{ padding: "16px 20px 20px" }}>
        <button onClick={() => setView("trips")} style={{ border: "none", background: "none", color: w60, fontSize: 14, cursor: "pointer", padding: 0, marginBottom: 8 }}>← Tilbake</button>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ color: w100, fontSize: 19, fontWeight: 500 }}>{trip.name}</div>
            <div style={{ color: w60, fontSize: 13, marginTop: 2 }}>{trip.destination}</div>
          </div>
          <div style={{ fontSize: 36 }}>{trip.cover}</div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
          {["oversikt", "oppgaver", "deltakere"].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ border: "none", cursor: "pointer", color: w100, borderRadius: 20, padding: "5px 14px", fontSize: 13, fontWeight: tab === t ? 500 : 400, background: tab === t ? accent : w15 }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "0 16px 16px" }}>
        {tab === "oversikt" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[["Avreise", trip.start_date], ["Hjemkomst", trip.end_date], ["Dager igjen", daysUntil(trip.start_date) + "d"], ["Budsjett", (trip.budget / 1000).toFixed(0) + "k kr"]].map(pair => (
                <div key={pair[0]} style={{ background: w08, borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 12, color: w60 }}>{pair[0]}</div>
                  <div style={{ fontSize: 18, fontWeight: 500, color: w100, marginTop: 2 }}>{pair[1]}</div>
                </div>
              ))}
            </div>
            {tripTasks.length > 0 && (
              <Card>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 500, fontSize: 14, color: w100 }}>Fremdrift</div>
                  <span style={{ fontSize: 13, color: w60 }}>{done}/{tripTasks.length}</span>
                </div>
                <div style={{ background: w15, borderRadius: 4, height: 6 }}>
                  <div style={{ width: Math.round(done / tripTasks.length * 100) + "%", height: "100%", borderRadius: 4, background: tealColor }} />
                </div>
              </Card>
            )}
          </div>
        )}

        {tab === "oppgaver" && (
          <div>
            {tripTasks.map((task: any) => {
              const assignee = members.find((m: any) => m.id === task.assignee_id)
              const dl = daysUntil(task.deadline)
              return (
                <Card key={task.id} style={{ marginBottom: 8, cursor: "pointer" }} onClick={() => toggleTask(task)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: 5, flexShrink: 0, border: task.done ? "none" : "1.5px solid " + w40, background: task.done ? tealColor : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {task.done && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: w100, textDecoration: task.done ? "line-through" : "none", opacity: task.done ? 0.5 : 1 }}>{task.title}</div>
                      {assignee && (
                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                          <Avatar name={assignee.name} color={assignee.color} size={18} />
                          <span style={{ fontSize: 12, color: w60 }}>{assignee.name}</span>
                        </div>
                      )}
                    </div>
                    {!task.done && task.deadline && <Badge color={dl < 7 ? "danger" : "warning"}>{"om " + dl + "d"}</Badge>}
                  </div>
                </Card>
              )
            })}
            {addingTask ? (
              <Card style={{ marginTop: 8 }}>
                <input value={taskForm.title} onChange={e => setTaskForm(f => ({ ...f, title: e.target.value }))} placeholder="Oppgavetittel"
                  style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "8px 10px", color: w100, fontSize: 14, outline: "none", marginBottom: 8 }} />
                <select value={taskForm.assignee_id} onChange={e => setTaskForm(f => ({ ...f, assignee_id: e.target.value }))}
                  style={{ width: "100%", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "8px 10px", color: w100, fontSize: 14, marginBottom: 8 }}>
                  <option value="">Velg ansvarlig…</option>
                  {members.map((m: any) => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
                <input value={taskForm.deadline} onChange={e => setTaskForm(f => ({ ...f, deadline: e.target.value }))} type="date"
                  style={{ width: "100%", boxSizing: "border-box", background: w15, border: "0.5px solid " + borderCol, borderRadius: 8, padding: "8px 10px", color: w100, fontSize: 14, outline: "none", marginBottom: 12 }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setAddingTask(false)} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "0.5px solid " + borderCol, background: "transparent", color: w60, cursor: "pointer" }}>Avbryt</button>
                  <button onClick={addTask} disabled={!taskForm.title} style={{ flex: 1, padding: "8px", borderRadius: 8, border: "none", background: taskForm.title ? accent : w15, color: "#fff", cursor: taskForm.title ? "pointer" : "not-allowed" }}>Legg til</button>
                </div>
              </Card>
            ) : (
              <button onClick={() => setAddingTask(true)} style={{ width: "100%", padding: "11px", borderRadius: 12, border: "1px dashed rgba(255,255,255,0.2)", background: "transparent", color: w60, fontSize: 14, cursor: "pointer", marginTop: 8 }}>
                + Legg til oppgave
              </button>
            )}
          </div>
        )}

        {tab === "deltakere" && (
          <div>
            {members.map((m: any) => {
              const myT = tripTasks.filter((t: any) => t.assignee_id === m.id)
              const doneT = myT.filter((t: any) => t.done).length
              return (
                <Card key={m.id} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar name={m.name} color={m.color} size={40} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: 15, color: w100 }}>{m.name}</div>
                      <div style={{ fontSize: 12, color: w60, marginTop: 1 }}>{myT.length} oppgaver · {doneT} fullført</div>
                    </div>
                    <Badge color={doneT === myT.length && myT.length > 0 ? "success" : "neutral"}>
                      {myT.length === 0 ? "Ingen" : doneT + "/" + myT.length}
                    </Badge>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── TASKS SCREEN ──────────────────────────────────────────────────────────────
function TasksScreen({ tasks, members }: any) {
  const [filter, setFilter] = useState("mine")
  const [userId, setUserId] = useState<string | null>(null)
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id || null)) }, [])
  const shown = filter === "mine" ? tasks.filter((t: any) => t.assignee_id === userId) : filter === "open" ? tasks.filter((t: any) => !t.done) : tasks

  return (
    <div style={{ background: brand, minHeight: 640 }}>
      <div style={{ padding: "20px 20px 16px" }}>
        <div style={{ color: w60, fontSize: 13 }}>Koordinering</div>
        <div style={{ color: w100, fontSize: 20, fontWeight: 500, marginTop: 2 }}>Oppgaver</div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          {[["mine", "Mine"], ["open", "Åpne"], ["all", "Alle"]].map(pair => (
            <button key={pair[0]} onClick={() => setFilter(pair[0])}
              style={{ border: "none", cursor: "pointer", color: w100, borderRadius: 20, padding: "5px 14px", fontSize: 13, background: filter === pair[0] ? accent : w15 }}>
              {pair[1]}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 16px" }}>
        {shown.map((task: any) => {
          const assignee = members.find((m: any) => m.id === task.assignee_id)
          const dl = daysUntil(task.deadline)
          return (
            <Card key={task.id} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: w100, textDecoration: task.done ? "line-through" : "none", opacity: task.done ? 0.5 : 1 }}>{task.title}</div>
                  <div style={{ fontSize: 12, color: w60, marginTop: 3 }}>{task.trip_name}</div>
                  {assignee && (
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6 }}>
                      <Avatar name={assignee.name} color={assignee.color} size={18} />
                      <span style={{ fontSize: 12, color: w60 }}>{assignee.name}</span>
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                  {task.done ? <Badge color="success">Ferdig</Badge> : task.deadline ? <Badge color={dl < 7 ? "danger" : "warning"}>{"om " + dl + "d"}</Badge> : null}
                </div>
              </div>
            </Card>
          )
        })}
        {shown.length === 0 && <div style={{ color: w40, fontSize: 13, textAlign: "center", padding: "40px 0" }}>Ingen oppgaver her 🎉</div>}
      </div>
    </div>
  )
}

// ─── AI SCREEN ─────────────────────────────────────────────────────────────────
function AIScreen({ members, trips }: any) {
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState<any[]>([])
  const [selected, setSelected] = useState<number | null>(null)

  async function generate() {
    setLoading(true); setSuggestions([]); setSelected(null)
    const prefStr = members.map((m: any) => m.name + ": " + (m.preferences?.type || "ingen preferanse") + ", budsjett " + (m.preferences?.budget || "ukjent") + " kr, ønsker: " + (m.preferences?.notes || "ingen")).join("\n")
    const prompt = "Du er en norsk ferieplanlegger. Gi 3 ferieideer for en familie pa " + members.length + " med disse preferansene:\n" + prefStr + "\nSvar KUN med JSON array (ingen backticks):\n[{\"tittel\":\"...\",\"destinasjon\":\"...\",\"periode\":\"...\",\"varighet\":\"...\",\"pris_per_person\":\"...\",\"begrunnelse\":\"...\",\"emoji\":\"...\"}]"
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, messages: [{ role: "user", content: prompt }] }) })
      const data = await res.json()
      const txt = (data.content || []).filter((b: any) => b.type === "text").map((b: any) => b.text).join("")
      setSuggestions(JSON.parse(txt.replace(/```json|```/g, "").trim()))
    } catch { setSuggestions([{ tittel: "Feil", begrunnelse: "Prøv igjen", destinasjon: "", periode: "", varighet: "", pris_per_person: "", emoji: "⚠️" }]) }
    setLoading(false)
  }

  return (
    <div style={{ background: brand, minHeight: 640 }}>
      <div style={{ padding: "20px 20px 20px" }}>
        <div style={{ color: w60, fontSize: 13 }}>Kunstig intelligens</div>
        <div style={{ color: w100, fontSize: 20, fontWeight: 500, marginTop: 2 }}>Ferieforslag</div>
        <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap", alignItems: "center" }}>
          {members.map((m: any) => <Avatar key={m.id} name={m.name} color={m.color} size={32} />)}
          <span style={{ fontSize: 12, color: w40, marginLeft: 4 }}>{members.length} deltakere</span>
        </div>
      </div>
      <div style={{ padding: "0 16px 16px" }}>
        <button onClick={generate} disabled={loading}
          style={{ width: "100%", padding: "14px", borderRadius: 12, border: "none", background: loading ? w15 : accent, color: "#fff", fontSize: 15, fontWeight: 500, cursor: loading ? "not-allowed" : "pointer", marginBottom: 20 }}>
          {loading ? "Analyserer…" : "✦ Generer ferieforslag"}
        </button>
        {suggestions.length === 0 && !loading && (
          <div style={{ textAlign: "center", padding: "30px 20px" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>✦</div>
            <div style={{ fontWeight: 500, color: w100 }}>Klar til å planlegge</div>
            <div style={{ fontSize: 13, color: w60, marginTop: 6 }}>AI analyserer alles ønsker og budsjett</div>
          </div>
        )}
        {suggestions.map((s, i) => (
          <Card key={i} style={{ marginBottom: 12, cursor: "pointer", border: selected === i ? "1.5px solid " + accent : "0.5px solid " + borderCol }} onClick={() => setSelected(selected === i ? null : i)}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 22 }}>{s.emoji || "🌍"}</span>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 15, color: w100 }}>{s.tittel}</div>
                    <div style={{ fontSize: 12, color: w60 }}>{s.destinasjon}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <Badge color="neutral">{s.periode}</Badge>
                  <Badge color="teal">{s.varighet}</Badge>
                  <Badge color="purple">{s.pris_per_person + " /pers"}</Badge>
                </div>
              </div>
              <span style={{ color: w40, fontSize: 14 }}>{selected === i ? "∧" : "∨"}</span>
            </div>
            {selected === i && (
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: "0.5px solid " + borderCol }}>
                <div style={{ fontSize: 13, color: w60, lineHeight: 1.6 }}>{s.begrunnelse}</div>
                <button style={{ marginTop: 12, width: "100%", padding: "10px", borderRadius: 10, border: "none", background: accent, color: "#fff", fontSize: 14, fontWeight: 500, cursor: "pointer" }}>Velg dette forslaget</button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}

// ─── PROFILE SCREEN ────────────────────────────────────────────────────────────
function ProfileScreen({ profile, members, trips, tasks, onSignOut }: any) {
  const myTrips = trips.filter((t: any) => t.members?.includes(profile?.id))
  const myTasks = tasks.filter((t: any) => t.assignee_id === profile?.id)
  const doneTasks = myTasks.filter((t: any) => t.done).length

  function syncCalendar() {
    const events = trips.map((trip: any) => {
      const s = trip.start_date?.replace(/-/g, "")
      const e = trip.end_date?.replace(/-/g, "")
      return "BEGIN:VEVENT\nSUMMARY:" + trip.name + "\nDTSTART;VALUE=DATE:" + s + "\nDTEND;VALUE=DATE:" + e + "\nEND:VEVENT"
    }).join("\n")
    const ics = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Famplan//NO\n" + events + "\nEND:VCALENDAR"
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }))
    a.download = "famplan-turer.ics"; a.click()
  }

  return (
    <div style={{ background: brand, minHeight: 640 }}>
      <div style={{ padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {profile && <Avatar name={profile.name} color={profile.color || tealColor} size={56} />}
          <div>
            <div style={{ color: w100, fontSize: 18, fontWeight: 500 }}>{profile?.name}</div>
            <div style={{ color: w60, fontSize: 13 }}>{profile?.email}</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 18 }}>
          {[["Turer", trips.length], ["Oppgaver", myTasks.length], ["Fullført", doneTasks]].map(pair => (
            <div key={pair[0]} style={{ textAlign: "center" }}>
              <div style={{ color: w100, fontSize: 22, fontWeight: 500 }}>{pair[1]}</div>
              <div style={{ color: w60, fontSize: 12 }}>{pair[0]}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "0 16px 16px" }}>
        <SecLabel>Integrasjoner</SecLabel>
        <Card style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: w15, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>📅</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: w100 }}>iOS Kalender</div>
                <div style={{ fontSize: 12, color: w60 }}>Eksporter alle turer til iCal</div>
              </div>
            </div>
            <button onClick={syncCalendar} style={{ border: "none", background: accent, color: "#fff", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>Synk</button>
          </div>
        </Card>
        <SecLabel>Familiemedlemmer</SecLabel>
        <Card style={{ marginBottom: 16 }}>
          {members.map((m: any, i: number, arr: any[]) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: i < arr.length - 1 ? "0.5px solid " + borderCol : "none" }}>
              <Avatar name={m.name} color={m.color} size={30} />
              <span style={{ fontSize: 14, color: w100, flex: 1 }}>{m.name}</span>
              {m.id === profile?.id && <Badge color="purple">Meg</Badge>}
            </div>
          ))}
        </Card>
        <button onClick={onSignOut} style={{ width: "100%", padding: "12px", borderRadius: 10, border: "0.5px solid rgba(233,69,96,0.4)", background: "transparent", color: "#ffb3c1", fontSize: 14, cursor: "pointer" }}>
          Logg ut
        </button>
      </div>
    </div>
  )
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [session, setSession] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [trips, setTrips] = useState<any[]>([])
  const [tasks, setTasks] = useState<any[]>([])
  const [members, setMembers] = useState<any[]>([])
  const [view, setView] = useState("home")
  const [activeTrip, setActiveTrip] = useState<any>(null)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session))
    supabase.auth.onAuthStateChange((_event, session) => setSession(session))
  }, [])

  useEffect(() => {
    if (session) { loadProfile(); loadData() }
  }, [session])

  async function loadProfile() {
    const { data } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
    setProfile(data ? { ...data, email: session.user.email } : null)
  }

  async function loadData() {
    const { data: tripData } = await supabase.from('trips').select('*, trip_members(user_id)').order('start_date')
    setTrips(tripData || [])
    const { data: memberData } = await supabase.from('profiles').select('*')
    setMembers(memberData || [])
    if (tripData && tripData.length > 0) {
      const tripIds = tripData.map((t: any) => t.id)
      const { data: taskData } = await supabase.from('tasks').select('*').in('trip_id', tripIds)
      const enriched = (taskData || []).map((task: any) => ({
        ...task,
        trip_name: tripData.find((t: any) => t.id === task.trip_id)?.name || ''
      }))
      setTasks(enriched)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    setSession(null); setProfile(null); setTrips([]); setTasks([]); setMembers([])
  }

  if (!session) return <AuthScreen onAuth={() => supabase.auth.getSession().then(({ data: { session } }) => setSession(session))} />

  const noNav = view === "tripDetail"

  function Screen() {
    if (view === "tripDetail" && activeTrip) return <TripDetailScreen trip={activeTrip} setView={setView} tasks={tasks} members={members} profile={profile} onTaskUpdated={loadData} />
    if (view === "tasks") return <TasksScreen tasks={tasks} members={members} />
    if (view === "ai") return <AIScreen members={members} trips={trips} />
    if (view === "profile") return <ProfileScreen profile={profile} members={members} trips={trips} tasks={tasks} onSignOut={signOut} />
    if (view === "trips") return <TripsScreen setView={setView} setActiveTrip={setActiveTrip} trips={trips} tasks={tasks} onTripCreated={loadData} />
    return <HomeScreen setView={setView} setActiveTrip={setActiveTrip} profile={profile} trips={trips} tasks={tasks} />
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "24px 16px 8px", minHeight: "100vh", background: "#0f0f1a" }}>
      <div style={{ width: 375, background: brand, borderRadius: 40, padding: "12px 0 0", boxShadow: "0 0 0 1px rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <div style={{ width: 100, height: 6, borderRadius: 3, background: w15 }} />
        </div>
        <div style={{ borderRadius: "28px 28px 0 0", overflow: "hidden" }}>
          <Screen />
          {!noNav && <BottomNav active={view} setView={setView} />}
        </div>
      </div>
    </div>
  )
}
