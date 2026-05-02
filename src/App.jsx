import { useState } from 'react'
import Counter from './components/Counter'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <Counter />
    </div>
  )
}

export default App
