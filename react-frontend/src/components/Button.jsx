import styles from "./Button.module.css";

export const Button = ({value, onClick}) => {
  return (
    <>
     <button onClick={onClick} className={styles.playButton}>{value}</button>
    </>
  )
}