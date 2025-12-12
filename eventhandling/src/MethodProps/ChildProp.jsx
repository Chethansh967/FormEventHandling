import React from 'react'

function ChildProp({message,color,notificationMesg}) {
  return (
    <div>
      <button onClick={()=>message({notificationMesg})} style={{color:color}}>click</button>
    </div>
  )
}

export default ChildProp
