import React from 'react'
import { useReducer } from 'react'

const Todo = () => {
    let data={
        input:"",
        list:[]
    }
    function reducer(state ,action){
        if(action.type=="inp"){
            return{
                ...state,
                input:action.payload
            }
        }
      else if(action.type=="add"){
            return {
                ...state,
                list:[...state.list,state.input]
                
            }
        }
        else if(action.type=='del'){
          return {
            ...state,
            list:state.list.filter((_,i)=>
            i!==action.payload
              )
          }
        }
    }
    let[state,dispatch]=useReducer(reducer,data)
  return (
    <div>
      <input onChange={(e) => dispatch({type:"inp",payload:e.target.value})} />
      <button onClick={()=>dispatch({type:"add"})}>add</button>
      <button onClick={()=>dispatch({type:"del"})}>del</button>
      {
        state.list.map((e)=>{
          return (
            <>
            <li>{e}</li>
            </>
          )
        }
        )
      }
    </div>
  )
}

export default Todo
