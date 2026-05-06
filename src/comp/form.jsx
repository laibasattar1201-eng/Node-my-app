import React from 'react'

function form({name, rollnum}) {

function clicknow() {
    alert("hi")
}
  return (
    <div>
    <h1> your name is {name} & your roll num is{rollnumber} </h1>  
<input type='text'placeholder='Enter your name'></input>
<button onClick={clicknow}>clicknow</button>
<input type='email'placeholder='Enter your email'></input>
<button onClick={clicknow}>clicknow</button>


    </div>
  )
}

export default form;