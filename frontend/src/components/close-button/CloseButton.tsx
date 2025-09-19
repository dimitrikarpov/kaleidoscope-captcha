import Styles from "./CloseButton.module.css"

type Props = {
  onClick: () => void
}

function CloseButton({ onClick }: Props) {
  return <div className={Styles.close} onClick={onClick} />
}

export default CloseButton
