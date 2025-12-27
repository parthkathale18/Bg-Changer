import React from 'react'
import ColorBar from './components/ColorBar'

const App = () => {
  return (
    <div className='h-screen w-full flex flex-col items-center justify-center'>
        <h1>Background Color Changer</h1>
        <ColorBar />
    </div>
  )
}

export default App