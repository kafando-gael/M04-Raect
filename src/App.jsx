import { useEffect, useReducer } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Main from './components/Main.jsx'

function App() {
  const items = [
    'Macaroni and Cheese',
    'Salmon with Potatoes',
    'Tofu with Vegetables',
    'Minestrone Soup',
  ]

  const dishObjects = items.map((dish, i) => ({
    id: i,
    title: dish,
  }))

  const [status, dispatch] = useReducer((s) => !s, false)

  useEffect(() => {
    console.log(`The restaurant is ${status ? 'open' : 'closed'}.`)
  }, [status])

  return (
    <div className="app">
      <h1 className="headline">
        The restaurant is currently {status ? 'open' : 'closed'}.
      </h1>

      <button className="button" onClick={() => dispatch()}>
        {status ? 'Close' : 'Open'} Restaurant
      </button>

      <Header name="Alex" year={new Date().getFullYear()} />
      <Main dishes={dishObjects} openStatus={status} onStatus={dispatch} />
    </div>
  )
}

export default App
