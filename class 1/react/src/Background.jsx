// import React from 'react'

import { ReactThreeFiber } from "@react-three/fiber";

// const Background = () => {
//     function changeBackground() {
//       document.body.style.backgroundColor = "red";
//     }
//   return (
//     <div>
//       <button onClick={changeBackground}>Change Background</button>
//     </div>
//   )
// }

// export default Background


import React, { useState } from 'react'
import { backgroundBlurriness } from "three/tsl";

const Background = () => {
    const [first, setfirst] = useState("lightblue")
  function changeBackground() {
    setfirst("red");
  }
  return (
    <div style={{ backgroundColor: first , height: "100vh", width: "100vw" }}>
      <button onClick={changeBackground}>Change Background</button>
    </div>
  )
}

export default Background
