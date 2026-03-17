import { useState } from "react";
import { Button } from "../components/Button";
import { useEffect } from "react";
import styles from "./Play.module.css";

export const Play = () => {
  const [player, setPlayer] = useState("X");
  const [clickAbility, setClickAbility] = useState([true, true, true, true, true, true, true, true, true]);
  const [valueInBox, setValueInBox] = useState(["?", "?", "?", "?", "?", "?", "?", "?", "?"]);
  const [isGameOver, setIsGameOver] = useState(false);

  useEffect(() => {
    if(isGameOver) {
      setClickAbility(clickAbility.map((val) => {
        return false;
      }));
    }
  }, [isGameOver])
  

  function change(ind) {

    if(clickAbility[ind] === false) {
      alert("Already Clcicked or Game Over");
      return;
    }

    setClickAbility(clickAbility.map((val, currInd) => {
      return currInd == ind ? false : val
    }));


    setValueInBox(valueInBox.map((val, currInd) => {
      if(ind == currInd) {
        return player == "X" ? "X" : "O" 
      } else return val;
    }));

    if(player == "X") setPlayer("O");
    else setPlayer("X"); 

    let valueInBoxTemp = valueInBox.map((val) => {
      return val;
    });
    valueInBoxTemp[ind] = (player == "X") ? "X" : "O";


    if(valueInBoxTemp[0] == valueInBoxTemp[1] && valueInBoxTemp[1] == valueInBoxTemp[2] && valueInBoxTemp[0] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[0] == valueInBoxTemp[3] && valueInBoxTemp[3] == valueInBoxTemp[6] && valueInBoxTemp[0] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[1] == valueInBoxTemp[4] && valueInBoxTemp[4] == valueInBoxTemp[7] && valueInBoxTemp[1] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[2] == valueInBoxTemp[5] && valueInBoxTemp[5] == valueInBoxTemp[8] && valueInBoxTemp[8] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[0] == valueInBoxTemp[4] && valueInBoxTemp[4] == valueInBoxTemp[8] && valueInBoxTemp[8] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[2] == valueInBoxTemp[4] && valueInBoxTemp[4] == valueInBoxTemp[6] && valueInBoxTemp[6] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[3] == valueInBoxTemp[4] && valueInBoxTemp[4] == valueInBoxTemp[5] && valueInBoxTemp[5] != "?") {
      setIsGameOver(true);
    } else if(valueInBoxTemp[6] == valueInBoxTemp[7] && valueInBoxTemp[7] == valueInBoxTemp[8] && valueInBoxTemp[8] != "?") {
      setIsGameOver(true);
    } 
  }

  return (
    <div className={styles.containerOfEverything}>
      <div className={styles.card}>
        <div>
          <Button onClick={() => {
            change(0);
          }} value={valueInBox[0]} />
        </div>
        <div>
          <Button onClick={() => {
            change(1);
          }} value={valueInBox[1]} />
        </div>
        <div>
          <Button onClick={() => {
            change(2);
          }} value={valueInBox[2]} />
        </div>
        <div>
          <Button onClick={() => {
            change(3);
          }} value={valueInBox[3]} />
        </div>
        <div>
          <Button onClick={() => {
            change(4);
          }} value={valueInBox[4]} />
        </div>
        <div>
          <Button onClick={() => {
            change(5);
          }} value={valueInBox[5]} />
        </div>
        <div>
          <Button onClick={() => {
            change(6);
          }} value={valueInBox[6]} />
        </div>
        <div>
          <Button onClick={() => {
            change(7);
          }} value={valueInBox[7]} />
        </div>
        <div>
          <Button onClick={() => {
            change(8);
          }} value={valueInBox[8]} />
        </div>
      </div>
      <div>
        <button onClick={() => {
          setClickAbility(clickAbility.map((val) => {
            return true;
          }));
          setValueInBox(valueInBox.map((val, currInd) => {
            return "?"
          }));
          setIsGameOver(false);
          setPlayer("X");
        }} className={styles.resetButton}>Start New Game</button>
      </div>
    </div>
  )

}