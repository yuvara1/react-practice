// ...existing code...
import { useState, useCallback, memo } from 'react'
import './App.css'

const AddButton = memo(({ onAdd }) => {
  console.log('AddButton rendered')
  return <button onClick={onAdd}>Add item</button>
})

export default function App() {
  const [count, setCount] = useState(0)
  const [items, setItems] = useState(['Item 1'])
  console.log('App rendered')

  
  const addItem = useCallback(() => {
    setItems(prev => [...prev, `Item ${prev.length + 1}`])
  }, [setItems])

  return (
    <div className="App" style={{ padding: 16 }}>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(c => c + 1)}>Increment count</button>

      <hr />

      <div>
        <strong>Items:</strong>
        <ul>
          {items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      </div>

      <AddButton onAdd={addItem} />
    </div>
  )
}
