import React, { useReducer } from 'react'


const emtyData={
    'username':'',
    'password':''
}

const reducerFn=(data,action)=>{
// console.log(data,action)
return {...data,[action.type]:action.val}
}
const ChapterUseReducer = () => {

    const[state,dispatchh]=useReducer(reducerFn,emtyData);
    console.log(state)
  return (
    <div>
        <h1>Use Reducer</h1>
<label htmlFor="username">Username</label>
<input type="text" name="username" onChange={(event)=>dispatchh({'val':event.target.value,'type':'username'})}></input>
<br/>
<label htmlFor="pasword">Username</label>
<input type="password" name="password" onChange={(event)=>dispatchh({'val':event.target.value,'type':'password'})}></input>
<br/>
<button>Submit</button>
<h1>Testt</h1>
    </div>
  )
}

export default ChapterUseReducer