import React from 'react'
import Card from './components/card'



const App = () => {
  return (
    <div className='parent'>
      <Card user='Salman Khan' para='An actor brings characters to life through emotion, expression, talent, and dedication.' img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnjlytGS_5igTeapFcMTIlmlfSQKIgDPh1Q8DT--XYMRHTtYnAHN31SM-fpet-nJxFiQrMXdt61Vlx9Q1PfMrjq50YNRp30sLCwGJfJ6U&s=10' />
      <Card user='Akshay Kumar' para='Every performance reflects hard work, creativity, confidence, and a passion for storytelling.' img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2nCjtWxKQjokWaoheFmiFC5y_tpcutDutFiLtldkq75c-DaPM68lKwOMYA_hYTBJHaLVKbgmByQV4-tah8q4T7f1op1azVE0pR3LnQzv9-A&s=10'  />
      <Card user='Aamir Khan' para='Great actors inspire audiences by creating memorable roles that entertain and emotionally connect.' img="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgWJDnyDGOex7GOf0V9egR6JbLUMiGGO05hNpAbdxbSg&s" />
    </div>
  )

}
export default App