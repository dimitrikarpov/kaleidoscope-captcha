import { useCallback, useState } from "react"
import type { PuzzleData } from "../../../../types"

type Params = {
  onSuccess: (data: PuzzleData) => void
}

const useFetchPuzzle = ({ onSuccess }: Params) => {
  const [data, setData] = useState<PuzzleData | undefined>()
  const [error, setError] = useState<false | unknown>(false)
  const [loading, setLoading] = useState(false)
  const [loaded, setIsLoaded] = useState(false)

  const fetchPuzzle = useCallback(async () => {
    setLoading(true)
    setIsLoaded(false)
    setData(undefined)

    try {
      const response = await fetch(`http://localhost:3001`)
      if (!response.ok) {
        throw new Error(`HTTP error: Status ${response.status}`)
      }
      const responseData = await response.json()
      setData(responseData)
      onSuccess(responseData)
    } catch (error) {
      setData(undefined)
      setError(error)
    } finally {
      setLoading(false)
      setIsLoaded(true)
    }
  }, [onSuccess])

  return { fetch: fetchPuzzle, data, loading, loaded, error }
}

export default useFetchPuzzle
