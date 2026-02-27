import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Player from './components/Player/Player'
import GameBoard from './components/GameBoard/GameBoard'
import Log from './components/Log/Log'
import Result from './components/Result/Result'
import winningcomb from './const/winningcomb'
import winningCombinations from './const/winningcomb'

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
]

function deriveActicePlayer(turns) {
  let currentPlayer = 'X'

  if (turns.length > 0 && turns[0].player === 'X') {
    currentPlayer = '0';
  }

  return currentPlayer;
}

function App() {

  const [gameTurns, setGameTurns] = useState([]);
  const activePlayer = deriveActicePlayer(gameTurns);
  let isWinner = false;

  let gameBoard = initialGameBoard.map(row => [...row]);
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }

  const handleSquareClick = (rowIndex, colIndex) => {

    // setActicePlayer((prevActicePlayer) => prevActicePlayer === "X" ? "0" : "X")

    setGameTurns((prevTurns) => {

      const currentPlayer = deriveActicePlayer(prevTurns);

      const updatedTurns = [{ square: { row: rowIndex, col: colIndex }, player: currentPlayer }, ...prevTurns]

      // console.log(updatedTurns)

      return updatedTurns;
    })

  }

  const handleRestart = () => {
    setGameTurns([]);
  }

  for (let combination of winningCombinations) {
    const firstSymbol = gameBoard[combination[0].row][combination[0].col]
    const secondSymbol = gameBoard[combination[1].row][combination[1].col]
    const thirdSymbol = gameBoard[combination[2].row][combination[2].col]

    console.log(firstSymbol, secondSymbol, thirdSymbol)

    if (firstSymbol && firstSymbol === secondSymbol && firstSymbol === thirdSymbol) {
      isWinner = true;
    }
  }

  return (
    <>
      <ol id="Players">
        <Player name="Player1" symbol="X" isActivePlayer={activePlayer === "X"} />
        <Player name="Player2" symbol="0" isActivePlayer={activePlayer === "0"} />
      </ol>
      <GameBoard onSquareSelect={handleSquareClick} board={gameBoard}></GameBoard>
      <Log turns={gameTurns}></Log>
      {isWinner && <Result onRestart={handleRestart}></Result>}
    </>
  )
}

export default App
