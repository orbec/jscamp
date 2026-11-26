import { useState } from 'react'

function useAISummary (jobId) {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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
    } catch (error) {
      setError(error)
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
