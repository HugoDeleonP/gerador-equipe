import { useState } from 'react'
import UserGenerator from './components/UserGenerator/UserGenerator.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <UserGenerator />
    </main>
  )
}

export default App
