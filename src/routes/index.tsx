import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import SignIn from '../pages/Sign-in'
import Register from '../pages/Register'

function Router() {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-cover bg-center bg-no-repeat">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="register" element={<Register />} />
      </Routes>
    </div>
  )
}

export default Router
