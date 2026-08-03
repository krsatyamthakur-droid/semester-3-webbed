import React, { useState } from 'react'

const LikeButton = () => {
    const [count, setcount] = useState(0);
   
  return (
    <div>
        <p>{count}</p>
      <button onClick={() => setcount(count + 1)}>Likes</button>



    </div>
  )
}

export default LikeButton
