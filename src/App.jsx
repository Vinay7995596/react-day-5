import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import RegisterForm from './Components/RegisterForm'
import Demo from './Components/demo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div style={{width:'100%'}}>
      {/* <RegisterForm /> */}
      <Demo />
    </div>
      
    </>
  )
}

export default App
