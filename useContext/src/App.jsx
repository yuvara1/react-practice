import { useState, createContext } from 'react'
import './App.css'
import Level2 from './Level2.jsx'

export const MyContext = createContext('Default Value')

function App() {
  const [contextValue, setContextValue] = useState('Provided Value')

  return (
    <>
      <div>
        <h1>Level 1</h1>
        <MyContext.Provider value={contextValue}>
          <Level2 />
        </MyContext.Provider>

        <div style={{ marginTop: 12 }}>
          <label>
            Context value:
            <input
              value={contextValue}
              onChange={e => setContextValue(e.target.value)}
              style={{ marginLeft: 8 }}
            />
          </label>
        </div>
      </div>
    </>
  )
}

export default App
