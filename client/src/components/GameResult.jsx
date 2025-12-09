import React from 'react'
import './GameResult.css'

function GameResult({ winner, promoCode, showPlayAgain, onPlayAgain }) {
  if (winner === 'X' && promoCode) {
    return (
      <div className="result-modal win">
        <div className="result-content">
          <div className="result-icon">🎉</div>
          <h2 className="result-title">Поздравляем! Ты выиграла!</h2>
          <div className="promo-section">
            <p className="promo-label">Твой промокод на скидку:</p>
            <div className="promo-code">{promoCode}</div>
            <p className="promo-hint">Сохрани его и используй при покупке!</p>
          </div>
          <button className="play-again-btn" onClick={onPlayAgain}>
            Играть ещё раз ✨
          </button>
        </div>
      </div>
    )
  }

  if (winner === 'O' || showPlayAgain) {
    return (
      <div className="result-modal lose">
        <div className="result-content">
          <div className="result-icon">💝</div>
          <h2 className="result-title">Не расстраивайся!</h2>
          <p className="result-message">Попробуй ещё раз, у тебя обязательно получится!</p>
          <button className="play-again-btn" onClick={onPlayAgain}>
            Играть ещё раз ✨
          </button>
        </div>
      </div>
    )
  }

  if (winner === 'draw') {
    return (
      <div className="result-modal draw">
        <div className="result-content">
          <div className="result-icon">🤝</div>
          <h2 className="result-title">Ничья!</h2>
          <p className="result-message">Хорошая игра! Попробуй ещё раз!</p>
          <button className="play-again-btn" onClick={onPlayAgain}>
            Играть ещё раз ✨
          </button>
        </div>
      </div>
    )
  }

  return null
}

export default GameResult

