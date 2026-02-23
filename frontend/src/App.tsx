import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import DisplayDevices from './components/DisplayDevices'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <DisplayDevices />
    </>
  )
}

export default App
