import { useState } from 'react'
import '../styles/Counter.css'

export default function Counter() {
  const [count, setCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const handleIncrement = () => {
    setCount(count + 1)
    triggerAnimation()
  }

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1)
      triggerAnimation()
    }
  }

  const handleReset = () => {
    setCount(0)
    triggerAnimation()
  }

  const triggerAnimation = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 300)
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="counter-card bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-2 text-gray-800">
          Counter App
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Click the buttons to increase or decrease
        </p>

        <div className="mb-8">
          <div
            className={`counter-display text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 text-center mb-6 transition-transform duration-300 ${
              isAnimating ? 'scale-110' : 'scale-100'
            }`}
          >
            {count}
          </div>
          <div className="counter-bar bg-gradient-to-r from-blue-100 to-purple-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-full transition-all duration-500"
              style={{
                width: `${Math.min((count + 50) / 100 * 100, 100)}%`,
              }}
            ></div>
          </div>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={handleDecrement}
            className="flex-1 bg-red-500 hover:bg-red-600 active:scale-95 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 text-2xl shadow-lg hover:shadow-xl"
          >
            −
          </button>
          <button
            onClick={handleIncrement}
            className="flex-1 bg-green-500 hover:bg-green-600 active:scale-95 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 text-2xl shadow-lg hover:shadow-xl"
          >
            +
          </button>
        </div>

        <button
          onClick={handleReset}
          className="w-full bg-gray-200 hover:bg-gray-300 active:scale-95 text-gray-800 font-bold py-3 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
        >
          Reset
        </button>

        <div className="mt-8 p-4 bg-gray-50 rounded-xl">
          <p className="text-center text-gray-600">
            <span className="text-sm">Current Count:</span>
            <br />
            <span className="text-2xl font-semibold text-gray-800">{count}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
