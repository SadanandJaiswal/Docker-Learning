import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Learning Docker</h1>
      <div className="card">
        <h2>Learning Docker from youtube and practicing the same to get a strong grip on the concepts.</h2>
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          No of Continuous Day Practice {count}
        </button>
        <p>
          Keep Practicing and keep learning. The more you practice the more you learn.
        </p>
      </div>
    </>
  )
}

export default App
