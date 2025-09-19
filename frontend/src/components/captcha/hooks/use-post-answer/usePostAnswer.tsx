import { useState } from "react"

export type PostAnswerResponse = {
  completed: boolean
}

type PostAnswerBody = {
  uuid: string
  value: number
}

const usePostAnswer = () => {
  const [data, setData] = useState<PostAnswerResponse | undefined>()
  const [error, setError] = useState<false | unknown>(false)
  const [loading, setLoading] = useState(true)
  const [loaded, setIsLoaded] = useState(false)

  const postAnswer = async (data: PostAnswerBody) => {
    setLoading(true)
    setIsLoaded(false)
    setData(undefined)

    try {
      const response = await fetch(
        `http://localhost:3001`,

        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      )
      if (!response.ok) {
        throw new Error(`HTTP error: Status ${response.status}`)
      }
      const responseData = await response.json()
      setData(responseData)
    } catch (error) {
      setData(undefined)
      setError(error)
    } finally {
      setLoading(false)
      setIsLoaded(true)
    }
  }

  const reset = () => {
    setLoading(false)
    setIsLoaded(false)
    setData(undefined)
    setError(false)
  }

  return { data, loading, loaded, error, post: postAnswer, reset }
}

export default usePostAnswer
