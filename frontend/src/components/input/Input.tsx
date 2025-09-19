import Styles from "./Input.module.css"

type Props = {
  value?: boolean
  isLoading: boolean
  onClick: () => void
}

function Input({ onClick, value }: Props) {
  return (
    <div className={Styles.container}>
      <input
        type="checkbox"
        id="captcha-checkbox"
        className={Styles.checkbox}
        checked={value}
        onChange={onClick}
      />
      <label htmlFor="captcha-checkbox">I am not a robot</label>
    </div>
  )
}

export default Input
