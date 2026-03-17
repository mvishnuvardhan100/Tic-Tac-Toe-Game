import styles from "./Home.module.css";
import { useNavigate } from "react-router-dom";

export const Home = () => {

  const navigate = useNavigate();

  return (
    
    <div className={styles.containerOfEverything}>
      <div className={styles.card}>
       <div className={styles.message}>
        <div>
         You Boring? Click the play button bellow
        </div>
       </div>
       <div className={styles.buttonName}>
        <button className={styles.Button} onClick={() => {
          navigate("/play");
        }}>Play</button>
       </div>
      </div>
     </div>
    
  )
}