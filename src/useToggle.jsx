

import { useState } from "react";
export default function  useToggle(defaultV){
    const [togg,setTogg]=useState(defaultV)

    const toggleVal=(val)=>{

        if(typeof val != 'boolean'){
            setTogg(!togg)
        }else{
            setTogg(val)
        }
    }
    return[togg,toggleVal]

}