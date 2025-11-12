import React from "react"
import Fish from "./Fish.jsx"
class Student extends React.Component{
  render(){
    return <h2>hi, i am codingal student and this is the first activity.</h2>
  }
}
function Student2(){
  return <h2>Hi, I am Codingal Student and this is the second activity.</h2>
}
function App() {


  return (
    <div>
      {/* Activity 1 */}
      <Student />
      {/* activity 2 */}
      <Student2 />
      {/* Activity 3 */}
      <Fish />
      <Fish />
      <Fish />
      <Fish />
      <Fish />
      <Fish />
    </div>
  );
}

export default App
