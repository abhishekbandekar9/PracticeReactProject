import React from 'react'
import { useParams } from 'react-router'

const Userdetail = () => {
    const paramD=useParams();
  return (
    <div>Teacher {paramD.id} {paramD.name}</div>
  )
}

export default Userdetail