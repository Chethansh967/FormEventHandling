import React from 'react'

function HandleEvents() {
    function handleClick(){
        console.log("hello");
    }
  return (
    <div>
      <button onClick={handleClick}>click</button>
    </div>
  )
}

export default HandleEvents
