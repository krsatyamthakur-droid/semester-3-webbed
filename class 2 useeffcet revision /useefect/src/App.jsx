import { useEffect, useState } from "react"


const App = () => {
  const [count, setcount] = useState(0)
  let [apidata, setapidata] = useState([])
  useEffect(() => {
   fetch('https://jsonplaceholder.typicode.com/todos')
     .then(response => response.json())
     .then(json => setapidata(json))
    
  }, [count])
  
  return (
    <div>
      {apidata.map(item => (
        <div key={item.id}>
          <h3>{item.title}</h3>
         
        </div>
      ))}   
      <p>{count}</p>
      <button onClick={()=> setcount(count + 1)}>click</button>
    </div>
  )
}

export default App
