import { useState } from 'react'

export default function Greeting({ name, value }) {
  const [likes, setLikes] = useState(0)
  const [setCount] = useState(0)

  return (
    <div className="greeting">
      <h2>Hello, mera naam {name} hai</h2>
      <p>Likes: {likes}</p>
      <button onClick={() => setLikes(likes + 1)}>👍 Like</button>
      <button onClick={() => setCount(value + 1)}>Count: {value}</button>
    </div>
  )
}