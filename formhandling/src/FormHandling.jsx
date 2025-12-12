import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Greeting from './Greeting';
import Counter from './Counter';

function FormHandling() {
    const navigate=useNavigate();
    const[username,setUsername]=useState()
    const[comments,setComments]=useState()
    const[topic,setTopic]=useState()
    const[gender,setGender]=useState("")
    const[count,setCount]=useState(0);

    const handleusername=event=>{
        console.log(`username ${event.target.value}`);
        setUsername(event.target.value);
    }
    const handleComments=event=>{
        setComments(event.target.value)
    }
    const  handleTopic=event=>{
        setTopic(event.target.value)
    }
    

    const handleSubmit=(event)=>{
         event.preventDefault();
        console.log(`username ${username} comments ${comments} topic ${topic}`)
        alert(`username ${username} comments ${comments} topic ${topic} gender ${gender}`)
      navigate("/message")
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
            <label>Username:</label>
            <input type='text' value={username} onChange={handleusername}/>
        </div>
        <div>
            <label>Comments:</label>
            <input type='text' value={comments} onChange={handleComments}/>
        </div>
        <div>
            <label>Topic</label>
            <select value={topic} onChange={handleTopic}>
                <option value="React">React</option>
                <option value="Angular">Angular</option>
            </select>
        </div>
        <div>
            <label>Gender: </label>
          <label>
            <input
              type="radio"
            //   name="gender" // ✅ same name for grouping
              value="Male"
              checked={gender === "Male"}
              onChange={(e) => setGender(e.target.value)}
            />
            Male
          </label>

          <label>
            <input
              type="radio"
            //   name="gender"
              value="Female"
              checked={gender === "Female"}
              onChange={(e) => setGender(e.target.value)}
            />
            Female
          </label>

          <label>
            <input
              type="radio"
            //   name="gender"
              value="Others"
              checked={gender === "Others"}
              onChange={(e) => setGender(e.target.value)}
            />
            Others
          </label>
        </div>
        <div>
            <button type='submit'>submit</button>
        </div>
      </form>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>increment</button>
      <Counter counter={count}/>
    </div>
  )
}

export default FormHandling
