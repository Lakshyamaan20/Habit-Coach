import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DotGrid from '../components/ui/DotGrid.jsx'
import StepProgress from '../components/ui/StepProgress.jsx'
import StepWelcome from '../components/onboarding/StepWelcome.jsx'
import StepHabits from '../components/onboarding/StepHabits.jsx'
import StepGoals from '../components/onboarding/StepGoals.jsx'
import StepReminders from '../components/onboarding/StepReminders.jsx'
import StepSummary from '../components/onboarding/StepSummary.jsx'
import { useApp } from '../context/AppContext.jsx'
import { syncProfile } from '../lib/api.js'

const STEPS = ['Welcome', 'Habits', 'Goals', 'Reminders', 'Summary']

const initialDraft = {
  name: '',
  habits: [],
  reminder: { enabled: false, time: '08:00' }
}

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState(initialDraft)
  const { updateProfile, setHabits, setReminder, completeOnboarding } = useApp()
  const navigate = useNavigate()

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const handleFinish = async () => {
    updateProfile({ name: draft.name.trim() })
    setHabits(draft.habits)
    setReminder(draft.reminder)
    completeOnboarding()

    // Best-effort sync to backend — doesn't block onboarding if server is down
    await syncProfile({ profile: { name: draft.name.trim() }, habits: draft.habits })

    navigate('/dashboard')
  }

  const stepProps = { draft, setDraft, onNext: next, onBack: back }

  return (
    <div className="relative min-h-screen overflow-hidden bg-paper">
      {/* Ambient background texture — same DotGrid component, low opacity, decorative only */}
      <DotGrid
        rows={14}
        cols={28}
        filledCount={0}
        size={5}
        gap={14}
        emptyClassName="bg-ink/[0.04]"
        className="pointer-events-none absolute -right-24 -top-16 opacity-80 sm:right-0"
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-2xl flex-col px-6 py-10 sm:py-16">
        <header className="mb-12 flex items-center justify-between">
          <span className="font-display text-lg font-semibold text-ink">Momentum</span>
          <StepProgress steps={STEPS} current={step} />
        </header>

        <main className="flex-1">
          {step === 0 && <StepWelcome {...stepProps} />}
          {step === 1 && <StepHabits {...stepProps} />}
          {step === 2 && <StepGoals {...stepProps} />}
          {step === 3 && <StepReminders {...stepProps} />}
          {step === 4 && <StepSummary draft={draft} onBack={back} onFinish={handleFinish} />}
        </main>
      </div>
    </div>
  )
}
