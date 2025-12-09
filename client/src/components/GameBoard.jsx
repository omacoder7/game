import React from 'react'
import './GameBoard.css'

function GameBoard({ board, onCellClick, disabled }) {
  const getCellContent = (value) => {
    if (value === 'X') {
      return <span className="x-mark">✕</span>
    } else if (value === 'O') {
      return <span className="o-mark">○</span>
    }
    return null
  }

  return (
    <div className="game-board">
      {board.map((cell, index) => (
        <button
          key={index}
          className={`cell ${cell ? 'filled' : ''} ${disabled ? 'disabled' : ''}`}
          onClick={() => onCellClick(index)}
          disabled={disabled || cell !== null}
        >
          {getCellContent(cell)}
        </button>
      ))}
    </div>
  )
}

export default GameBoard

