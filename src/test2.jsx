import React from "react";

const Test2=({popUp,name})=>{

    function deff() {
        console.log("Daiky");
    }

return(

    <>
    <h1 onClick={()=>popUp(name)}>{name}</h1>
    </>
)
}

export default Test2;
