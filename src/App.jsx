import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Card({title})
{
  const [likes,setLikes]=useState (false)
  return (
<>
<h1>
{title} 
</h1>
<button onClick={()=>setLikes(
  !likes
)}>{likes?"Unlike":"Like"}</button>
</>
  )
}
function App() {


  return (
    <>
    <h1>Functional Arrow component</h1>
    <Card  title={"Game of Thrones"} />
    <Card  title={"Vikings"} />
    <Card  title={"Breaking Bad"} />
    </>
  )
}


export default App
