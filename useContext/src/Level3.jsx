import React from 'react'
import { useContext } from 'react'
import { MyContext } from './App.jsx'
function Level3() {
    const contextValue = useContext(MyContext);
  return (
    <div>
        <h3>level 3</h3>
        <p>Context Value: {contextValue}</p>
    </div>
  )
}

export default Level3
