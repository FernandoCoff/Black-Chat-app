import { useState } from 'react'
import ChatContainer from '../components/ChatContainer'
import RightSidebar from '../components/RightSidebar'
import Sidebar from '../components/Sidebar'
import type { UserProfile } from '../models/User'

function Home() {
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)

  return (
    <div className="h-screen w-screen border sm:px-[15%] sm:py-[5%]">
      <div
        className={`grig-cols-1 relative grid h-full overflow-hidden rounded-2xl border-2 border-gray-500 backdrop-blur-xl ${selectedUser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]' : 'md:grid-cols-2'}`}
      >
        <Sidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
        <ChatContainer
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
        />
        <RightSidebar selectedUser={selectedUser} />
      </div>
    </div>
  )
}

export default Home
