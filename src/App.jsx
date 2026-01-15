import React from 'react'
import Card from './componentes/card'

function App() {
  return (
    <>
   <div class="parent">
      <Card user='Manju Raj' age={20} img='https://plus.unsplash.com/premium_photo-1764691305643-81bffa53e848?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/> 
      <Card user="Mahi Sing" age={25} img='https://plus.unsplash.com/premium_photo-1764695440099-2c5e152e950a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
       <Card user="Vasu Deva" age={25} img='https://plus.unsplash.com/premium_photo-1682089804117-cea5d901647f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
         <Card user="Leena Sing" age={25} img='https://plus.unsplash.com/premium_photo-1764695440099-2c5e152e950a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
        <Card user="Reena Sing" age={25} img='https://images.unsplash.com/photo-1569292912461-802a58b76d5f?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
        
   </div>
</>
  )
}

export default App