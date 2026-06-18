import React, { useEffect, useRef, useState } from "react";

const Test = ({ children, name, color }) => {
    
  const [count, setCount] = React.useState(0);
  const [check, setCheck] = useState([]);
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");
const [time,setTime]=useState(0)
const inputRef=useRef(null);

  function handleChekbox(event) {
    console.log("test1", event.target.value, event.target.checked);
    if (event.target.checked) {
      setCheck([...check, event.target.value]);
    } else {
      setCheck([...check.filter((obj) => obj != event.target.value)]);
    }
  }
  function enterInput(){
    console.log(inputRef)
    inputRef.current.focus();
    inputRef.current.style.color="red"

  }

  useEffect(()=>{
   const intervals = setInterval(()=>{
        setTime(new Date().toLocaleTimeString())
    },1000)
    return () =>{clearInterval(intervals); console.log('test444')};
  },[])
  //radio btn

  return (
    <div>
      {/* {name.map((data,index)=>{
          return<li>{data}</li>
        })}
        <h5>{count}</h5>
        <div style={{marginTop:'10px',background:"blue"}}>
            <button onClick={()=> setCount(count+1)}>Increase</button>
            <button onClick={()=> setCount(count-1)}>Decrease</button>
        </div>
        <div>
             { //multiple conditions
                count ==0 ?<h1>test {count}</h1>
                :count==2 ?<h1>testttt {count}</h1>
                :null
             }


        </div>
        <div style={{backgroundColor:color}}> // pass jsx as props
        {children}
        </div> */}

      {/*  checkbox */}
      {/* <div key="1">
    <input type="checkbox" id="php" onChange={handleChekbox} value="php"></input>
    <label htmlFor='php'>PHp</label>
</div>
<div key="2">
    <input type="checkbox" id="javascript" onChange={handleChekbox} value="javascript"></input>
    <label htmlFor='javascript'>PHp</label>
</div>
<h1>{check}</h1> */}

      {/* radio button  */}

      {/* <div>
        <input
          type="radio"
          id="male"
          value="male"
          name="gender"
          onChange={(e) => setGender(e.target.value)}
          checked={gender == "male"}
        ></input>
        <label htmlFor="male">Male</label>
        <input
          type="radio"
          id="femal"
          value="female"
          name="gender"
          onChange={(e) => setGender(e.target.value)}
          checked={gender == "female"}
        ></input>
        <label htmlFor="female">Female</label>

        <h3>{gender}</h3>
        <h4>Select City</h4>
        <select
          defaultValue={"delhi"}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          <option value="mumbai">Mumbai</option>
          <option value="delhi">Delhi</option>
        </select>
        <h3>Select City: {city}</h3>
      </div> */}
      {/* clock */}
    {/* <h1>Time: {time}</h1> */}

     {/* useRef */}
     {/* <input ref={inputRef} type="text" placeholder="Enter Name" ></input>
     <button onClick={enterInput}></button> */}

     {/* passing function as props */}
    

    </div>
  );
};

export default Test;

export function Test3() {
  return (
    <>
      <h1>tes3</h1>
    </>
  );
}
