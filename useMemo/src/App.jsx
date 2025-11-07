import { useState,useMemo } from 'react'

import './App.css'


const App = () => {
  const [count, setCount] = useState(0)
  const [item, setItem] = useState(10)
  console.log('App Rendered')
  const calculation = useMemo(() => {
    return expensiveCalculation(item)
  }, [item])
  
  return (
    <div className="App">
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <h1>Item: {item}</h1>
      <button onClick={() => setItem(item + 10)}>Increment Item</button>
      <h2>Calculation: {calculation}</h2>
    </div>
  )
}

export default App
function expensiveCalculation(num) {
  console.log('Calculating...')
  for (let i = 0; i < 1000000000; i++) {}
  return num * 2
}
