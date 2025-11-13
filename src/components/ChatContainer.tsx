import { useRef, useEffect } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import type { UserProfile } from '../models/User'
import { formatMessageTime } from '../lib/utils'

interface ChatContainerProps {
  selectedUser: UserProfile | null
  setSelectedUser: React.Dispatch<React.SetStateAction<UserProfile | null>>
}

const ChatContainer = ({
  selectedUser,
  setSelectedUser,
}: ChatContainerProps) => {

  const scrollEnd = useRef<HTMLDivElement>(null)

  useEffect(()=>{
    if(scrollEnd.current){
      scrollEnd.current.scrollIntoView({behavior: 'smooth'})
    }
  }, [])


  return selectedUser ? (
    <div className="relative h-full overflow-scroll backdrop-blur-lg">
      <div className="mx-4 flex items-center gap-3 border-b border-stone-500 py-3">
        <img
          src={assets.profile_martin}
          alt="user-profile-image"
          className="w-8 rounded-full"
        />
        <p className="flex flex-1 items-center gap-2 text-lg text-white">
          Martin Johnson
          <span className="h-2 w-2 rounded-full bg-green-500"></span>
        </p>
        <img
          onClick={() => setSelectedUser(null)}
          src={assets.arrow_icon}
          alt="back-button"
          className="max-w-5 md:hidden"
        />
        <img
          src={assets.help_icon}
          alt="help-button"
          className="max-w-5 max-md:hidden"
        />
      </div>
      {/* Chat Area */}
      <div className="flex h-[calc(100%-120px)] flex-col overflow-y-scroll p-3 pb-6">
        {messagesDummyData.map((message, index) => (
          <div
            className={`flex items-end justify-end gap-2 ${message.senderId !== '680f50e4f10f3cd28382ecf9' && 'flex-row-reverse'}`}
            key={index}
          >
            {message.image ? (
              <img
                src={assets.bgImage2}
                alt="image"
                className="mb-8 max-w-[230px] overflow-hidden rounded-lg border border-gray-700"
              />
            ) : (
              <p
                className={`mb-8 max-w-[200px] rounded-lg bg-violet-500/30 p-2 font-light break-all text-white md:text-sm
                  ${message.senderId === '680f50e4f10f3cd28382ecf9' ? 'rounded-br-none' : 'rounded-bl-none'}`}
              >
                {message.text}
              </p>
            )}

            <div className="text-center text-xs">
              <img src={message.senderId === '680f50e4f10f3cd28382ecf9' ? assets.avatar_icon : assets.profile_martin} alt=""
              className='w-7 rounded-full'/>
              <p className='text-gray-500'>{formatMessageTime(message.createdAt)}</p>
            </div>
          </div>
        ))}
        <div ref={scrollEnd}></div>
      </div>
      {/* Button Area */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3">
        <div className="flex-1 flex items-center bg-gray-100/12 px-3 rounded-full">
          <input type="text" placeholder="Enviar Mensagem"
          className='flex-1 text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400'/>
          <input type="file" id='image' accept='image/png, image/jpeg, image/jpg' hidden/>
          <label htmlFor='image'>
            <img src={assets.gallery_icon} alt="upload image button" className='w-5 mr-2 cursor-pointer' />
          </label>
        </div>
        <img src={assets.send_button} alt="send button" className="w-7 cursor-pointer" />
      </div>

    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-2 bg-white/10 text-gray-500 max-md:hidden">
      <img src={assets.logo_icon} alt="logo-icon" className="max-w-16" />
      <p className="text-lg font-medium text-white">
        Sua equipe sempre conectada
      </p>
    </div>
  )
}

export default ChatContainer
