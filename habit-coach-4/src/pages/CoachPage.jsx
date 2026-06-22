import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext.jsx'
import { HABIT_CATALOG, FREQUENCY_OPTIONS } from '../lib/habitCatalog.js'
import { Flame, Sparkles, Send } from 'lucide-react'

const freqLabel = (id) => FREQUENCY_OPTIONS.find((f) => f.id === id)?.label ?? id

function last7() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().slice(0, 10))
  }
  return days
}

function streakFor(dates) {
  if (!dates || !dates.length) return 0
  const sorted = [...new Set(dates)].sort().reverse()
  const today = new Date().toISOString().slice(0, 10)
  let streak = 0
  let cur = new Date(today)
  for (const d of sorted) {
    const diff = Math.round((cur - new Date(d)) / 86400000)
    if (diff === 0 || diff === 1) { streak++; cur = new Date(d) } else break
  }
  return streak
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-card border border-line bg-surface p-4">
      <p className="font-display text-2xl font-bold text-ink">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  )
}

export default function CoachPage() {
  const { state, getHabitStats } = useApp()
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatRef = useRef(null)

  const week = last7()

  const doneThisWeek = state.habits.reduce((acc, h) => {
    const dates = state.checkIns[h.id] ?? []
    return acc + week.filter((d) => dates.includes(d)).length
  }, 0)
  const possible = state.habits.length * 7
  const pct = possible > 0 ? Math.round((doneThisWeek / possible) * 100) : 0
  const topStreak = Math.max(0, ...state.habits.map((h) => streakFor(state.checkIns[h.id] ?? [])))
  const best = state.habits.reduce(
    (b, h) => {
      const s = streakFor(state.checkIns[h.id] ?? [])
      return s > b.streak ? { name: h.name, streak: s } : b
    },
    { name: '—', streak: 0 }
  )

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages])

  function buildSystemPrompt() {
    const habitsInfo = state.habits
      .map((h) => {
        const dates = state.checkIns[h.id] ?? []
        const weekDone = week.filter((d) => dates.includes(d)).length
        return `- ${h.name} (${freqLabel(h.frequency)}): ${weekDone}/7 days this week, streak ${streakFor(dates)} days`
      })
      .join('\n')
    return `You are a warm, encouraging AI habit coach for ${state.profile.name || 'the user'}. Keep responses concise (2-4 sentences max). Here is their current habit data:\n${habitsInfo || 'No habits set up yet.'}`
  }

  async function callClaude(userMessage) {
    const allMessages = [
      ...messages.map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: userMessage }
    ]
    const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!apiKey) throw new Error('Missing VITE_ANTHROPIC_API_KEY environment variable.')
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: buildSystemPrompt(),
        messages: allMessages
      })
    })
    const data = await res.json()
    return data.content?.map((c) => c.text || '').join('') || 'Sorry, something went wrong.'
  }

  async function sendMessage() {
    const msg = input.trim()
    if (!msg || loading) return
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: msg }])
    setLoading(true)
    try {
      const reply = await callClaude(msg)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: "Couldn't reach the AI right now. Try again shortly." }])
    }
    setLoading(false)
  }

  async function generateWeeklyInsight() {
    const habitsInfo = state.habits
      .map((h) => {
        const dates = state.checkIns[h.id] ?? []
        return `${h.name}: ${week.filter((d) => dates.includes(d)).length}/7 days, streak ${streakFor(dates)}d`
      })
      .join(', ')
    const prompt = `Give me a 3-sentence weekly insight report. My habits this week: ${habitsInfo || 'none set up yet'}. Be specific, encouraging, and end with one actionable tip for next week.`
    setMessages((prev) => [...prev, { role: 'user', content: '✦ Generate my weekly insight' }])
    setLoading(true)
    try {
      const reply = await callClaude(prompt)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: "Couldn't reach the AI right now." }])
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">AI Coach</h1>
        <p className="mt-1 text-sm text-muted">Your personal habit coach, powered by AI.</p>
      </div>

      {/* Weekly stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard value={doneThisWeek} label="Check-ins this week" />
        <StatCard value={`${pct}%`} label="Weekly completion" />
        <StatCard value={`${topStreak}d`} label="Top streak" />
        <StatCard value={best.streak > 0 ? best.name : '—'} label="Best performing habit" />
      </div>

      {/* Weekly insight button */}
      <button
        onClick={generateWeeklyInsight}
        disabled={loading}
        className="w-full rounded-card border border-dashed border-line py-3 text-sm font-medium text-muted transition-colors hover:border-ember hover:text-ember disabled:opacity-40"
      >
        ✦ Generate this week's insight report
      </button>

      {/* Chat */}
      <div
        ref={chatRef}
        className="flex max-h-64 flex-col gap-3 overflow-y-auto rounded-card border border-line bg-surface p-4"
      >
        {messages.length === 0 ? (
          <p className="text-sm text-muted text-center py-6">
            Generate a weekly report or ask anything about your habits.
          </p>
        ) : (
          messages.map((m, i) => (
            <div
              key={i}
              className={[
                'rounded-card px-4 py-3 text-sm leading-relaxed max-w-[90%]',
                m.role === 'assistant'
                  ? 'bg-paper border border-line self-start'
                  : 'bg-ember/10 border border-ember/20 self-end'
              ].join(' ')}
            >
              {m.content}
            </div>
          ))
        )}
        {loading && (
          <div className="self-start rounded-card border border-line bg-paper px-4 py-3 text-sm italic text-muted">
            Thinking…
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
          placeholder="Ask your coach anything…"
          rows={2}
          className="flex-1 resize-none rounded-card border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:border-ember focus:ring-1 focus:ring-ember/30 transition-colors"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || loading}
          className="self-end rounded-card bg-ember px-4 py-3 text-white transition-colors hover:bg-ember-dark disabled:opacity-40"
        >
          <Send size={15} />
        </button>
      </div>
    </div>
  )
}
