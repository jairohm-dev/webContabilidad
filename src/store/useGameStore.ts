import { create } from 'zustand'
import type { DialogueLine } from '../data/dialogues'
import { quizQuestions } from '../data/quizQuestions'

export type GamePhase = 'intro' | 'classroom' | 'market' | 'company' | 'summary'

export type FinancialInputs = {
  salePrice: number
  variableCost: number
  fixedCosts: number
  unitsSold: number
}

type GameState = {
  phase: GamePhase
  points: number
  correctAnswers: number
  answeredQuestions: number
  dialogueLines: DialogueLine[]
  dialogueIndex: number
  dialogueVisible: boolean
  boardFocused: boolean
  pdfOpen: boolean
  quizOpen: boolean
  calculatorOpen: boolean
  menuOpen: boolean
  financialInputs: FinancialInputs
  startGame: () => void
  setPhase: (phase: GamePhase) => void
  openDialogue: (lines: DialogueLine[]) => void
  advanceDialogue: () => void
  closeDialogue: () => void
  focusBoard: () => void
  setPdfOpen: (open: boolean) => void
  setQuizOpen: (open: boolean) => void
  answerQuestion: (isCorrect: boolean) => void
  resetQuizProgress: () => void
  setCalculatorOpen: (open: boolean) => void
  setMenuOpen: (open: boolean) => void
  updateFinancialInputs: (patch: Partial<FinancialInputs>) => void
  finishGame: () => void
  resetGame: () => void
}

const defaultFinancialInputs: FinancialInputs = {
  salePrice: 35,
  variableCost: 18,
  fixedCosts: 2400,
  unitsSold: 220,
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'intro',
  points: 0,
  correctAnswers: 0,
  answeredQuestions: 0,
  dialogueLines: [],
  dialogueIndex: 0,
  dialogueVisible: false,
  boardFocused: false,
  pdfOpen: false,
  quizOpen: false,
  calculatorOpen: false,
  menuOpen: false,
  financialInputs: defaultFinancialInputs,
  startGame: () => set({ phase: 'classroom' }),
  setPhase: (phase) => set({ phase }),
  openDialogue: (lines) =>
    set({ dialogueLines: lines, dialogueIndex: 0, dialogueVisible: true }),
  advanceDialogue: () => {
    const { dialogueIndex, dialogueLines } = get()
    if (dialogueIndex < dialogueLines.length - 1) {
      set({ dialogueIndex: dialogueIndex + 1 })
      return
    }
    set({ dialogueVisible: false })
  },
  closeDialogue: () => set({ dialogueVisible: false }),
  focusBoard: () => set({ boardFocused: true }),
  setPdfOpen: (pdfOpen) => set({ pdfOpen }),
  setQuizOpen: (quizOpen) => set({ quizOpen }),
  answerQuestion: (isCorrect) =>
    set((state) => ({
      answeredQuestions: Math.min(state.answeredQuestions + 1, quizQuestions.length),
      correctAnswers: state.correctAnswers + (isCorrect ? 1 : 0),
      points: state.points + (isCorrect ? 25 : 0),
    })),
  resetQuizProgress: () => set({ answeredQuestions: 0, correctAnswers: 0 }),
  setCalculatorOpen: (calculatorOpen) => set({ calculatorOpen }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  updateFinancialInputs: (patch) =>
    set((state) => ({ financialInputs: { ...state.financialInputs, ...patch } })),
  finishGame: () => set({ phase: 'summary', calculatorOpen: false }),
  resetGame: () =>
    set({
      phase: 'intro',
      points: 0,
      correctAnswers: 0,
      answeredQuestions: 0,
      dialogueLines: [],
      dialogueIndex: 0,
      dialogueVisible: false,
      boardFocused: false,
      pdfOpen: false,
      quizOpen: false,
      calculatorOpen: false,
      menuOpen: false,
      financialInputs: defaultFinancialInputs,
    }),
}))
