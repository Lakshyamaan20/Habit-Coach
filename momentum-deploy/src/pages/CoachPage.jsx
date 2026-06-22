import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { FREQUENCY_OPTIONS } from '../lib/habitCatalog.js'
import { Send } from 'lucide-react'
const freqLabel = id => FREQUENCY_OPTIONS.find(f => f.id === id)?.label ?? id
function last7() { return Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));return d.toISOString().slice(0,10)}) }
function streakFor(dates) {
  if (!dates?.length) return 0
  const s=[...new Set(dates)].sort().reverse(); let n=0,c=new Date(new Date().toISOString().slice(0,10))
  for(const d of s){const diff=Math.round((c-new Date(d))/86400000);if(diff===0||diff===1){n++;c=new Date(d)}else break}
  return n
}
const StatCard = ({value,label}) => (
  <div className="rounded-card border border-line bg-surface p-4">
    <p className="font-display text-2xl font-bold text-ink">{value}</p>
    <p className="mt-1 text-xs text-muted">{label}</p>
  </div>
)
export default function CoachPage() {
  const { state } = useApp()
  const [msgs, setMsgs] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const ref = useRef(null)
  const week = last7()
  const doneThisWeek = state.habits.reduce((a,h)=>{const dates=state.checkIns[h.id]??[];return a+week.filter(d=>dates.includes(d)).length},0)
  const possible = state.habits.length * 7
  const pct = possible > 0 ? Math.round((doneThisWeek/possible)*100) : 0
  const topStreak = Math.max(0,...state.habits.map(h=>streakFor(state.checkIns[h.id]??[])))
  const best = state.habits.reduce((b,h)=>{const s=streakFor(state.checkIns[h.id]??[]);return s>b.streak?{name:h.name,streak:s}:b},{name:'—',streak:0})
  useEffect(()=>{if(ref.current)ref.current.scrollTop=ref.current.scrollHeight},[msgs])
  function buildPrompt() {
    const info = state.habits.map(h=>{const dates=state.checkIns[h.id]??[];return`- ${h.name} (${freqLabel(h.frequency)}): ${week.filter(d=>dates.includes(d)).length}/7 days, streak ${streakFor(dates)}d`}).join('\n')
    return `You are a warm encouraging AI habit coach for ${state.profile.name||'the user'}. Keep responses 2-4 sentences. Habit data:\n${info||'No habits yet.'}`
  }
  async function callAI(userMsg) {
    const allMsgs = [...msgs.map(m=>({role:m.role,content:m.content})),{role:'user',content:userMsg}]
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) throw new Error('Missing VITE_ANTHROPIC_API_KEY')
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method:'POST',
      headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
      body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:1000,system:buildPrompt(),messages:allMsgs})
    })
    const data = await res.json()
    return data.content?.map(c=>c.text||'').join('')||'Something went wrong.'
  }
  async function send(msg) {
    if(!msg.trim()||loading) return
    setInput(''); setMsgs(p=>[...p,{role:'user',content:msg}]); setLoading(true)
    try { const r=await callAI(msg); setMsgs(p=>[...p,{role:'assistant',content:r}]) }
    catch { setMsgs(p=>[...p,{role:'assistant',content:"Couldn't reach AI. Check your API key."}]) }
    setLoading(false)
  }
  async function weeklyInsight() {
    const info=state.habits.map(h=>`${h.name}: ${week.filter(d=>(state.checkIns[h.id]??[]).includes(d)).length}/7 days, streak ${streakFor(state.checkIns[h.id]??[])}d`).join(', ')
    await send(`Give me a 3-sentence weekly insight. My habits: ${info||'none'}. Be specific, encouraging, end with one tip.`)
  }
  return (
    <div className="space-y-6">
      <div><h1 className="font-display text-2xl font-bold text-ink">AI Coach</h1><p className="mt-1 text-sm text-muted">Your personal habit coach, powered by AI.</p></div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard value={doneThisWeek} label="Check-ins this week" />
        <StatCard value={`${pct}%`} label="Weekly completion" />
        <StatCard value={`${topStreak}d`} label="Top streak" />
        <StatCard value={best.streak>0?best.name:'—'} label="Best habit" />
      </div>
      <button onClick={weeklyInsight} disabled={loading} className="w-full rounded-card border border-dashed border-line py-3 text-sm font-medium text-muted hover:border-ember hover:text-ember disabled:opacity-40">✦ Generate this week's insight report</button>
      <div ref={ref} className="flex max-h-64 flex-col gap-3 overflow-y-auto rounded-card border border-line bg-surface p-4">
        {msgs.length===0 ? <p className="text-sm text-muted text-center py-6">Generate a weekly report or ask anything.</p>
          : msgs.map((m,i)=><div key={i} className={['rounded-card px-4 py-3 text-sm leading-relaxed max-w-[90%]',m.role==='assistant'?'bg-paper border border-line self-start':'bg-ember/10 border border-ember/20 self-end'].join(' ')}>{m.content}</div>)}
        {loading && <div className="self-start rounded-card border border-line bg-paper px-4 py-3 text-sm italic text-muted">Thinking…</div>}
      </div>
      <div className="flex gap-3">
        <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send(input)}}}
          placeholder="Ask your coach anything…" rows={2}
          className="flex-1 resize-none rounded-card border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-ember focus:ring-1 focus:ring-ember/30 transition-colors" />
        <button onClick={()=>send(input)} disabled={!input.trim()||loading} className="self-end rounded-card bg-ember px-4 py-3 text-white hover:bg-ember-dark disabled:opacity-40"><Send size={15} /></button>
      </div>
    </div>
  )
}
