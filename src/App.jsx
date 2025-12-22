import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [listOfUser, setlistOfUser]= useState([])
  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users").
    then(res =>{
      console.log(res.data)
      setlistOfUser(res.data)
    })
  },[])
//  const handlePosts= async() => {
//   fetch("https://jsonplaceholder.typicode.com/posts")
//   .then(function(res){
    
//     return res.json()
  
//   })
//   .then(data=> {
//     setPosts(data)
//     console.log(data.slice(0,10))
//   })
// }
  return (
   <>
   {/* {posts && posts.slice(0,10).map((post, index)=>(
    <p key={index}>{post.body}</p>
   ))} */}
   {/* <button onClick={handlePosts}>Get posts</button> */}
   {listOfUser && listOfUser.slice(0,10).map((user, index)=>(
    <div style={{border:"1px solid white"}} key={index}>
      <h1>{user.name}</h1>
      <p>{user.phone}</p>
      <p>{user.website}</p>
      <p>{user.username}</p>
      </div>
   ))}

   </>
  )
}

export default App
