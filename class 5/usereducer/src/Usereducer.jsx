import React, { useReducer } from 'react'

const Usereducer = () => {
    function reduce(state,action){
        if(action.type=='inc'){
            return state+1;
        }
    }
    let [state, dispatch] = useReducer(reduce, 0);
  return (
    <div>
      <h1>{state}</h1>
      <button onClick={() => dispatch({ type: "inc" })}>add</button>
    </div>
  )
}

export default Usereducer
