import React from 'react'

function card(props) {
   
  return (
    <div class="child">
        <img src={props.img} alt="" />
        <h1>{props.user}</h1>
        <h1>Age: {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
  </div>
  )
}

export default card