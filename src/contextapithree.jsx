import React,{useContext} from 'react';
import { SubjectContext } from './ContextData';

const Contextapithree = () => {
    var sub=useContext(SubjectContext)
  return (
    <div style={{backgroundColor:'lightblue',padding:'20px'}}>
        <h1>Three Sub :  {sub}</h1>

    </div>
  )
}

export default Contextapithree