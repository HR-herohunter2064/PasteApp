import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import Navbar from './componetns/Navbar'
import Home from './componetns/Home'
import Paste from './componetns/Paste'
import ViewPaste from './componetns/ViewPaste'
import { RouterProvider } from 'react-router-dom'

const router = createBrowserRouter(
  [
    {
      path: "/",
      element :
      <div>
        <Navbar/>
        <Home/>
      </div> 
    },

    {
      path: "/pastes",
      element :
      <div>
        <Navbar/>
        <Paste/>
      </div> 
    },

    {
      path: "/pastes/:id",
      element :
      <div>
        <Navbar/>
        <ViewPaste/>
      </div> 
    }
  ]
)

function App() {

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
