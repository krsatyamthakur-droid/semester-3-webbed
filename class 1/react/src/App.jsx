import React, { useState } from 'react'
import Background from './Background';

const App = () => {
  const [count, setcount] = useState(0);
  function increment(){
    setcount(count+1);
  }
  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>add</button>
      <Background  />
    </div>
  )
}

export default App
