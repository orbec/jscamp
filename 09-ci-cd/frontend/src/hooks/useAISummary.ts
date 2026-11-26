import { useState } from 'react'
import type { JobId } from '../types'

function useAISummary (jobId: JobId) {
  const [summary, setSummary] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const generateSummary = async () => {
    const apiUrl = import.meta.env.VITE_API_URL

    setLoading(true)
    setError(null)
    setSummary('')

    try {
      const response = await fetch(`${apiUrl}/ai/summary/${jobId}`)
      if (!response.ok) {
        throw new Error('Error retornando el  resumen para este trabajo')
      }
      if (!response.body) {
        throw new Error('No se recibi[o respuesta por aprte del servidor')
      }
      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          break
        }

        const chunkText = decoder.decode(value, { stream: true })
        setSummary(prev => prev + chunkText)
      }
    } catch (error: any) {
      setError(error instanceof Error ? error.message : 'Error desconocido')
    } finally {
      setLoading(false)
    }
  }
  return {
    generateSummary,
    summary,
    loading,
    error
  }
}

export default useAISummary
