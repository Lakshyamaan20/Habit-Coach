import { Droplet, Dumbbell, BookOpen, Moon, PenLine, Apple, Sparkles, Wallet } from 'lucide-react'

export const HABIT_CATALOG = [
  { id: 'water', name: 'Drink more water', icon: Droplet },
  { id: 'move', name: 'Move daily', icon: Dumbbell },
  { id: 'read', name: 'Read', icon: BookOpen },
  { id: 'meditate', name: 'Meditate', icon: Sparkles },
  { id: 'sleep', name: 'Sleep on time', icon: Moon },
  { id: 'journal', name: 'Journal', icon: PenLine },
  { id: 'eat', name: 'Eat mindfully', icon: Apple },
  { id: 'save', name: 'Track spending', icon: Wallet }
]

export const FREQUENCY_OPTIONS = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekdays', label: 'Weekdays' },
  { id: '3x', label: '3x / week' },
  { id: '5x', label: '5x / week' }
]
