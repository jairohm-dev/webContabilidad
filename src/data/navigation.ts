import { BarChart3, BookOpen, Compass, Sparkles } from 'lucide-react'

export type PageId = 'home' | 'unit1' | 'unit2' | 'synthesis'

export const navItems = [
  { id: 'home', label: 'Inicio', shortLabel: 'Inicio', icon: Compass },
  { id: 'unit1', label: 'Unidad I', shortLabel: 'Unidad I', icon: BookOpen },
  { id: 'unit2', label: 'Unidad II', shortLabel: 'Unidad II', icon: BarChart3 },
  { id: 'synthesis', label: 'Síntesis', shortLabel: 'Síntesis', icon: Sparkles },
] as const
