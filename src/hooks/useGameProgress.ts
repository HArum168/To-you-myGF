import { useEffect, useState } from 'react'
import { STORAGE_KEY } from '../config'

type Progress = { unlocked: number; completed: number[] }
const initial: Progress = { unlocked: 0, completed: [] }

export function useGameProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...initial, ...JSON.parse(saved) as Progress } : initial
    } catch { return initial }
  })

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)) }, [progress])

  function completeMission(id: number) {
    setProgress(current => ({
      unlocked: Math.max(current.unlocked, Math.min(id + 1, 5)),
      completed: current.completed.includes(id) ? current.completed : [...current.completed, id],
    }))
  }
  function resetProgress() { setProgress(initial) }
  return { progress, completeMission, resetProgress }
}
