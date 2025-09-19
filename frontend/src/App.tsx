import Captcha from "./components/captcha/Captcha"
import Modal from "react-modal"
import Input from "./components/input/Input"
import { useCallback, useContext, useEffect, useState } from "react"
import CloseButton from "./components/close-button/CloseButton"
import { PuzzleMapWalkerContext } from "./services/puzzle-map-walker/PuzzleMapWalkerContext"
import useFetchPuzzle from "./components/captcha/hooks/use-fetch-puzzle/useFetchPuzzle"
import { convertTaskToStepsMap } from "./components/captcha/hooks/use-fetch-puzzle/convertTaskToStepsMap"
import usePostAnswer from "./components/captcha/hooks/use-post-answer/usePostAnswer"

Modal.setAppElement("#root")

function App() {
  const [isChecked, setIsChecked] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  const { init: initPuzzleWalker } = useContext(PuzzleMapWalkerContext)

  const {
    fetch: fetchPuzzle,
    loading: isPuzzleLoading,
    loaded: isPuzzleLoaded,
    data: puzzle,
  } = useFetchPuzzle({
    onSuccess: (data) => {
      initPuzzleWalker(convertTaskToStepsMap(data.task))
    },
  })

  const {
    data: answer,
    loaded: isAnswerLoaded,
    post: postAnswer,
    reset: resetAnswer,
  } = usePostAnswer()

  const loadNewPuzzle = useCallback(() => {
    fetchPuzzle()
    resetAnswer()
  }, [fetchPuzzle, resetAnswer])

  const onInputClick = () => {
    loadNewPuzzle()
  }

  const onCloseClick = () => {
    setIsOpen(false)
    setIsChecked(false)
  }

  const onSubmitClick = (value: number) => {
    if (puzzle?.uuid) {
      postAnswer({ uuid: puzzle.uuid, value })
    }
  }

  useEffect(() => {
    if (isPuzzleLoaded && puzzle && !isOpen) {
      setIsOpen(true)
    }
  }, [isPuzzleLoaded, puzzle, isOpen])

  useEffect(() => {
    if (isAnswerLoaded && answer && answer.completed) {
      setIsChecked(true)
      setIsOpen(false)
      return
    }

    if (isAnswerLoaded && answer && !answer.completed) {
      loadNewPuzzle()
      return
    }
  }, [answer, isAnswerLoaded, loadNewPuzzle])

  const displayPuzzle = isPuzzleLoaded && puzzle?.image

  return (
    <div>
      <Input
        isLoading={isPuzzleLoading}
        value={isChecked}
        onClick={onInputClick}
      />
      <Modal isOpen={isOpen} style={modalStyles}>
        <CloseButton onClick={onCloseClick} />
        {displayPuzzle && (
          <Captcha image={puzzle.image} onSubmit={onSubmitClick} />
        )}
      </Modal>
    </div>
  )
}

export default App

const modalStyles = {
  overlay: {
    backgroundColor: "#2d2f35",
  },
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
    backgroundColor: "#242424",
    border: "1px solid #101011",
  },
}
