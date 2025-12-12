import React, { useState } from 'react'
import ChildProp from './ChildProp'

function Methodprops() {
    const[color,setColor]=useState()
    const[message,setMessage]=useState("Hello");
    const[information,setInformation]=useState();
    const[display,isDisplay]=useState("none");
    const fruits=["Apple","Banana","Orange"];
    const state=new Map(
      [
        [1,"Jammu"],
        [2,"Andra"],
        [3,"Karnataka"]
      ]
    )
    const handleClick=(notificationMesg)=>{
        console.log(notificationMesg.notificationMesg);
        console.log("hello");
        setColor('blue')
        setInformation(notificationMesg.notificationMesg)
        isDisplay("block")
        console.log(state);
      
    }
  return (
    <div>
        <h1>{information}</h1>
      <ChildProp message={handleClick} color={color} notificationMesg={message}/>
      <ul style={{display:display}}>
        {
          fruits.map((fruit,index)=>(
            <li key={index}>{fruit}</li>
          ))
        }
        {/* {state.map((state)=>(
          <li key={state.key}>{state.value}</li>
        ))} */}
      </ul>
    </div>
  )
}

export default Methodprops
