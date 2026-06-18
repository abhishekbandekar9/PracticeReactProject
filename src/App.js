import logo from './logo.svg';
// import './App.css';
import './headerNew.css'
import Test,{Test3} from './test.jsx'
import Test2 from './test2.jsx';
import  Forwardrefff  from './forwardReff.jsx';
import { Activity, lazy, Suspense, useEffect, useEffectEvent, useRef,useState, useTransition } from 'react';
import ActionStateExam from './actionStateExample.jsx';
import { Contextapione } from './contextapione.jsx';
import { SubjectContext } from './ContextData.jsx';
import useToggle from './useToggle.jsx';
import {Routes,Route, Link,Navigate} from 'react-router';
import About from './About.jsx';
import Home from './Home.jsx';
// import NavBr from './NavBr.jsx';
import PageNotFound from './PageNotFound.jsx';
import Students from './Students.jsx';
import Teachers from './Teachers.jsx';
import Userdetail from './Userdetail.jsx';
import ChapterUseReducer from './ChapterUseReducer.jsx';
import UserlazyComp from './UserlazyComp.jsx';
import ReduxExmaple from './ReduxExmaple.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


const Userlazy=lazy(()=> import('./UserlazyComp.jsx'))
function App() {
 const collage=['mpes','mahatma phule']
 const testReff=useRef(null)
 const [load,setload]=useState(false);
 const [checkDisable,setCheckDisable]=useState(false);
 const [pending,startTransition]=useTransition();
 const [data,setData]=useState({
  name:"javascript",
  address:{
    city:'mumbai',
    state:'Maharashtra'
  }
})
  const showpop=(name)=>{
    alert(name)
  }
  const checkTranas= async ()=>{
    // using states
    // setCheckDisable(true)
    // await new Promise(res => setTimeout(res,2000));
    // setCheckDisable(false)
    startTransition(async ()=>{
          await new Promise(res => setTimeout(res,2000));
    })
  }

  const handleData=(event)=>{
    data.name=event.target.value
    setData({...data}) 
  }
    const handleCity=(city)=>{
    data.address.city=city;
    // setData({...data})
    setData({...data,address:{...data.address,city}})
  }
  const [customV,setCustomV]=useToggle(false)
  const [hideStatus,setHideStatus] = useState(true)
  const [checkCoutnt,setheckCoutnt]=useState(0)
  const countControl=useEffectEvent(()=>{
setheckCoutnt(checkCoutnt+1);

  })
//   useEffect(()=>{
//     console.log("qwerr")
//     const interval=setInterval(()=>
//     {
//           console.log("ttttt")
// countControl()
// // setheckCoutnt(checkCoutnt+1);
//     },1000)
//     return ()=> clearInterval(interval)
//   },[])
//   //[checkCoutnt]
  return (
    <div className="App/1">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <h5>Shree Ganesh</h5>
        <h5>Shree Kuldev</h5>
        <h5>Shree Swami Samarth</h5>
        <h5>Shree SthanDev</h5>
        <h5>Shree Eisthdev</h5>
      </header> */}
      {/* <Test name={collage} color="red">
        <h2>Props</h2>
      </Test>
      <Test3/> */}

      {/* forword reff */}
     {/* <Forwardrefff treff={testReff}/>
     <button onClick={()=>testReff.current.focus()}>Focus</button> */}

{/* using state */}
     {/* <button disabled={checkDisable} onClick={checkTranas}>Click</button> */}
     {/* <button disabled={pending} onClick={checkTranas}>Click</button> */}

     {/* udatting nested obj */}
          {/* <label htmlFor='input1'>Name</label>
     <input id="input1" 
     onChange={handleData}></input>
    <label htmlFor='city'></label>
     <input id="city" onChange={(event)=> handleCity(event.target.value)}></input>
    <hr/>
    <h1>Name : {data.name}</h1>
        <h2>City : {data.address.city}</h2>
                <h3>state : {data.address.state}</h3>
 */}
   {/* useActionState */}
   {/* <ActionStateExam></ActionStateExam> */}


    {/* useContextApi */}
   {/* <div style={{backgroundColor:'lightcoral',padding:'20px'}}>
    <SubjectContext.Provider value="Marathi">
    <h1>parent Comp</h1>
<Contextapione/>
</SubjectContext.Provider>
</div> */}

{/* customHook */}
{/* <button onClick={setCustomV}>Toggle heading</button>
<button onClick={() => setCustomV(false)}
  >hide heading</button>
<button onClick={() => setCustomV(true)}>Show heading</button>
<hr></hr>
{
  customV ? <h1>Heading Test</h1>:null
} */}

{/* Routing */}
  {/* <Route path="/*" element={<PageNotFound/>}></Route> // if route not found */}

{/* <> */}
{/* <NavBr></NavBr>
<Routes>
  <Route path="/" element={<Home/>}>
  <Route path="student" element={<Students/>}></Route>
            <Route path="teacher" element={<Teachers/>}></Route>
  </Route>
  <Route path="/about" element={<About/>}/>
  <Route path="/*" element={<Navigate to="/"/>}>
  </Route>
</Routes> */}
{/* <Routes>
  <Route element={<NavBr/>}>
  <Route path="/about/check?" element={<About/>}/>
  </Route>
              <Route path="teacher/:id/:name?" element={<Userdetail/>}></Route>

   <Route path="/home" element={<Home/>}>
            <Route element></Route>
            <Route path="teacher" element={<Teachers/>}></Route>

  </Route>
    <Route path="/*" element={<PageNotFound/>}></Route>

</Routes> */}
{/* </> */}
{/* <ChapterUseReducer/> */}

{/* lazy loading */}
{/* 
{
  load?<Suspense fallback={<h1>Loading....</h1>}> <Userlazy/></Suspense>:null
} */}

{/*19.2.0 New Feture Activity its use for hide and show component but if any filled data inside any compo. it will not clear the data    */}
{/* 
<button onClick={()=>setHideStatus(false)}>Hide</button>
<button onClick={()=>setHideStatus(true)}>show</button>
<Activity mode={hideStatus== true?'visible':'hidden'}>
<Comp1/>
</Activity>
<Activity mode={hideStatus!= true?'visible':'hidden'}>
<Comp2/>
</Activity> */}
{/* useEventHook */}

{/* <h1>{checkCoutnt}</h1> */}
<ReduxExmaple/>
    </div>
  );
}

function Comp1(){
  return(
    <>
    <h1>Home</h1>
    </>
  )
}

function Comp2(){
  return(
    <>
    <input name="test" type='text'></input>
    </>
  )
}
export default App;
