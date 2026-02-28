import {useState , useRef , useEffect } from "react"
import Die from "./Die"
import { nanoid } from "nanoid"
import Confetti from "react-confetti"

export default function App() {

  const [dice, setDice] = useState(generateNewDie())
  const buttonRef = useRef(null)


  const gameWon = dice.every(die => die.isHeld) &&
       dice.every(die => die.value === dice[0].value)

     
    useEffect(() => {
      if (gameWon) {
        buttonRef.current.focus()
      } 
    }, [gameWon])


  function generateNewDie() {
    return new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      isHeld: false,
      id: nanoid()
    }))
  }

  function rollDice() {
    if(gameWon){
      setDice(generateNewDie())
    } else {
      setDice(oldDice =>
        oldDice.map(die =>
          die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        )
      )
    }
  }

  function hold(id) {
    setDice(oldDice =>
      oldDice.map(die =>
        die.id === id
          ? { ...die, isHeld: !die.isHeld }
          : die
      )
    )
  }

  const diceElements = dice.map(dieObj => (
    <Die
      key={dieObj.id}
      value={dieObj.value}
      isHeld={dieObj.isHeld}
      hold={() => hold(dieObj.id)}
    />
  ))

  return (
    <main>
      {gameWon && <Confetti />}
      <h1 className="title"> Tenzies</h1>
      <p className="instructions">Roll until all dice are the same Click each die to freeze it at its current value between rolls.</p>
      
      <div className="dice-container">
        {diceElements}
      </div>

      <button ref={buttonRef} className="roll-button" onClick={rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
      <footer className="footer">
        <p>Created by <a href="https://github.com/yourusername">Suryansh Rana</a></p>
      </footer>
    </main>
  )
}