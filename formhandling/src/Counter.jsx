import React from 'react'

function Counter({props}) {
    console.log("Rendering");
  return (
    <div>
      <h1>{props}</h1>
    </div>
  )
}

export default Counter  
