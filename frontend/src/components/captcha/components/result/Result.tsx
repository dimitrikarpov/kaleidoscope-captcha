import Styles from "./Result.module.css"

type Props = {
  isCompleted?: boolean
}

function Result({ isCompleted }: Props) {
  const displayEmptyString = isCompleted === undefined
  const displaySuccessMessage = isCompleted === true
  const displayFailedMessage = isCompleted === false

  return (
    <div className={Styles.result}>
      {!!displayEmptyString && <p>&nbsp;</p>}
      {!!displaySuccessMessage && (
        <p className={Styles.success}>Ты не робот!</p>
      )}
      {!!displayFailedMessage && <p className={Styles.fail}>Попался, робот!</p>}
    </div>
  )
}

export default Result
