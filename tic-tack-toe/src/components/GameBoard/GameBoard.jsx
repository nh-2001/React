import { useState } from "react"
import "./GameBoard.css"

export default function GameBoard({ onSquareSelect, board }) {

    // const handleGameBoardUpdate = (rowIndex, colIndex) => {
    //     setUpdatedGameBoard((prevGameBoard) => {
    //         const updatedGameBoard = prevGameBoard.map(row => [...row])
    //         if(prevGameBoard[rowIndex][colIndex]){}
    //         updatedGameBoard[rowIndex][colIndex] = prevGameBoard[rowIndex][colIndex] ? prevGameBoard[rowIndex][colIndex] : activePlayerSymbol
    //         return updatedGameBoard;
    //     })
    //     onSquareSelect(rowIndex, colIndex);
    // }


    return (
        <>
            <ul className="board">
                {board.map((row, rowIndex) => (
                    <li key={rowIndex} className="board-row">
                        {row.map((playerSymbol, colIndex) => (
                            <button
                                key={colIndex}
                                className="board-cell"
                                onClick={() => onSquareSelect(rowIndex, colIndex)}
                                disabled={playerSymbol != null}>
                                {playerSymbol}
                            </button>
                        ))}
                    </li>
                ))}
            </ul>
        </>
    )
}
