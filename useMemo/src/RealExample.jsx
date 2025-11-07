// ...existing code...
import { useState, useMemo, memo } from 'react'
import './App.css'

const ProductList = memo(({ items, onSelect }) => {
  console.log('ProductList rendered')
  return (
    <ul>
      {items.map(p => (
        <li key={p.id}>
          <button onClick={() => onSelect(p)}>{p.name} — ${p.price}</button>
        </li>
      ))}
    </ul>
  )
})

const ExpensiveResult = memo(({ value }) => {
  console.log('ExpensiveResult rendered')
  return <div>Expensive calc result: {value}</div>
})

const PRODUCTS = [
  { id: 1, name: 'Keyboard', price: 29 },
  { id: 2, name: 'Mouse', price: 19 },
  { id: 3, name: 'Monitor', price: 159 },
  { id: 4, name: 'Laptop', price: 999 },
  { id: 5, name: 'Chair', price: 120 },
]

export default function App() {
  const [count, setCount] = useState(0)
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(PRODUCTS[0])

  // filter only when `query` changes
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? PRODUCTS.filter(p => p.name.toLowerCase().includes(q)) : PRODUCTS
  }, [query])

  // expensive calc only when selected.price changes
  const expensive = useMemo(() => expensiveCalculation(selected.price), [selected.price])

  return (
    <div className="App">
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(c => c + 1)}>Increment unrelated Count</button>

      <hr />

      <label>
        Search:
        <input value={query} onChange={e => setQuery(e.target.value)} />
      </label>

      <ProductList items={filtered} onSelect={setSelected} />

      <div>
        <strong>Selected:</strong> {selected.name} — ${selected.price}
      </div>

      <div>
        <strong>Filtered total:</strong> {filtered.length}
      </div>

      <ExpensiveResult value={expensive} />
    </div>
  )
}

function expensiveCalculation(price) {
  // lighter cost for development; still demonstrates useMemo
  let r = 0
  for (let i = 0; i < 1_000_000; i++) r += i % 5
  return Math.round((price * 1.23 + r * 1e-6) * 100) / 100
}
// ...existing code...