import React,{useState} from 'react'
import Contextapitwo from './contextapitwo'
import { SubjectContext } from './ContextData'

export const Contextapione = () => {
    const [testv,settestV]=useState("Marathi")
  return (
    <div style={{backgroundColor:'lightyellow',padding:'20px'}}>
        <SubjectContext.Provider value={testv}>
        <h1>One</h1>
        <button onClick={()=> settestV("Malwani")}></button>
                <Contextapitwo />
        </SubjectContext.Provider>
    </div>
  )
}

// export default Contextapione