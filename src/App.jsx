import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoUpload from './components/VideoUpload'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='flex flex-col items-center justify-center py-9 space-y-9'>
        <h1 className='text-4xl font-bold text-gray-800 dark:text-gray-100'>Welcome to video streaming app</h1>
      
      <VideoUpload />

      </div>
    </>
  )
}

export default App
