import React, { useState } from 'react'
import './App.css'
import GameBoard from './components/GameBoard'
import GameResult from './components/GameResult'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isPlayerTurn, setIsPlayerTurn] = useState(true)
  const [gameOver, setGameOver] = useState(false)
  const [winner, setWinner] = useState(null)
  const [promoCode, setPromoCode] = useState(null)
  const [showPlayAgain, setShowPlayAgain] = useState(false)

  const checkWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  const checkDraw = (squares) => {
    return squares.every(square => square !== null) && !checkWinner(squares)
  }

  const makeComputerMove = async (currentBoard) => {
    // Простая AI логика: сначала пытается выиграть, потом блокирует игрока, потом занимает центр, потом случайный ход
    const availableMoves = currentBoard
      .map((square, index) => square === null ? index : null)
      .filter(val => val !== null)

    if (availableMoves.length === 0) return currentBoard

    let bestMove = null

    // Попытка выиграть
    for (let move of availableMoves) {
      const testBoard = [...currentBoard]
      testBoard[move] = 'O'
      if (checkWinner(testBoard) === 'O') {
        bestMove = move
        break
      }
    }

    // Блокировка игрока
    if (bestMove === null) {
      for (let move of availableMoves) {
        const testBoard = [...currentBoard]
        testBoard[move] = 'X'
        if (checkWinner(testBoard) === 'X') {
          bestMove = move
          break
        }
      }
    }

    // Занять центр
    if (bestMove === null && availableMoves.includes(4)) {
      bestMove = 4
    }

    // Случайный ход
    if (bestMove === null) {
      bestMove = availableMoves[Math.floor(Math.random() * availableMoves.length)]
    }

    const newBoard = [...currentBoard]
    newBoard[bestMove] = 'O'
    return newBoard
  }

  const handleCellClick = async (index) => {
    if (board[index] || gameOver || !isPlayerTurn) return

    const newBoard = [...board]
    newBoard[index] = 'X'
    setBoard(newBoard)
    setIsPlayerTurn(false)

    const winner = checkWinner(newBoard)
    if (winner) {
      setGameOver(true)
      setWinner('X')
      // Генерируем промокод и отправляем в Telegram
      try {
        const response = await axios.post(`${API_URL}/game/win`)
        setPromoCode(response.data.promoCode)
      } catch (error) {
        console.error('Ошибка при отправке победы:', error)
      }
      return
    }

    if (checkDraw(newBoard)) {
      setGameOver(true)
      setWinner('draw')
      try {
        await axios.post(`${API_URL}/game/lose`)
      } catch (error) {
        console.error('Ошибка при отправке ничьей:', error)
      }
      return
    }

    // Ход компьютера
    setTimeout(async () => {
      const computerBoard = await makeComputerMove(newBoard)
      setBoard(computerBoard)

      const computerWinner = checkWinner(computerBoard)
      if (computerWinner) {
        setGameOver(true)
        setWinner('O')
        setShowPlayAgain(true)
        try {
          await axios.post(`${API_URL}/game/lose`)
        } catch (error) {
          console.error('Ошибка при отправке проигрыша:', error)
        }
        return
      }

      if (checkDraw(computerBoard)) {
        setGameOver(true)
        setWinner('draw')
        try {
          await axios.post(`${API_URL}/game/lose`)
        } catch (error) {
          console.error('Ошибка при отправке ничьей:', error)
        }
        return
      }

      setIsPlayerTurn(true)
    }, 500)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setIsPlayerTurn(true)
    setGameOver(false)
    setWinner(null)
    setPromoCode(null)
    setShowPlayAgain(false)
  }

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Крестики-нолики</h1>
        <p className="subtitle">Играй и выигрывай промокоды!</p>
        
        {gameOver && (
          <GameResult
            winner={winner}
            promoCode={promoCode}
            showPlayAgain={showPlayAgain}
            onPlayAgain={resetGame}
          />
        )}

        <GameBoard
          board={board}
          onCellClick={handleCellClick}
          disabled={!isPlayerTurn || gameOver}
        />

        {!gameOver && (
          <div className="turn-indicator">
            {isPlayerTurn ? (
              <span className="turn-text">✨ Твой ход!</span>
            ) : (
              <span className="turn-text">💭 Компьютер думает...</span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App

