import React from 'react'
import { Background } from './components/Background'
import { Fourground } from './components/Fourground'

const App = () => {
  return (
    <div className='relative w-full h-screen'>
     
      <Background/>
      <Fourground/>
    </div>
  )
}

export default App