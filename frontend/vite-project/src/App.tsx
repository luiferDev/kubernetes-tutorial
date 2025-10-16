import { useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api')
      const data = await response.json()
      setMessages((prevMessages) => [...prevMessages, data.message])
    } catch (err) {
      setMessages((prevMessages) => [...prevMessages, (err as Error).message])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <h1>DEMO kubernetes</h1>
      <button onClick={handleClick} disabled={loading}>
        {loading ? 'Cargando...' : 'Obtener mensaje'}
      </button>
      <ul>
        {messages.map((msg, index) => (
          <li key={index}>{msg}</li>
        ))}
      </ul>
    </>
  )
}

export default App
