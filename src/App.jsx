import { useState } from 'react'
import './App.css'

function App() {
  const [x, setX] = useState('start')
  const [number, setNumber] = useState(0)

  const onButtonClick = () => {
    if (x === 'start') {
      setX('☀️ Starting Near the Sun – Mercury!')
    } else if (x === '☀️ Starting Near the Sun – Mercury!') {
      setX('🔥 Passing Venus – Bright and Beautiful!')
    } else if (x === '🔥 Passing Venus – Bright and Beautiful!') {
      setX('🌍 Visiting Earth – Our Home Planet!')
    } else if (x === '🌍 Visiting Earth – Our Home Planet!') {
      setX('🔴 Landing on Mars – The Red Wonder!')
    } else if (x === '🔴 Landing on Mars – The Red Wonder!') {
      setX('🌀 Exploring Jupiter – The Giant!')
    } else if (x === '🌀 Exploring Jupiter – The Giant!') {
      setX('💫 Reaching Saturn – The Ringed Beauty!')
    } else if (x === '💫 Reaching Saturn – The Ringed Beauty!') {
      setX('🎉 Mission Complete – You’ve Explored the Solar System!')
    } else if (x === '🎉 Mission Complete – You’ve Explored the Solar System!') {
      setX('start')
    }
  }

  const Increment = () => {
    setNumber(number + 1)
  }

  const Decrement = () => {
    setNumber(number - 1)
  }

  return (
    <>
      <div className="container">
        <p>{x}</p>
        <button onClick={onButtonClick}>Change Text</button>

        <div className="container-1">
          <h1>{number}</h1>
          <div className="action-button">
            <button onClick={Increment}>+</button>
            <button onClick={Decrement}>-</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
