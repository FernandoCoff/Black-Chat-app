import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import SignIn from '../pages/Sign-in'
import Profile from '../pages/Profile'

function Router() {
  return (
    <div className="bg-[url('./src/assets/bgImage.svg')] bg-cover bg-center bg-no-repeat">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="sign-in" element={<SignIn />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </div>
  )
}

export default Router
