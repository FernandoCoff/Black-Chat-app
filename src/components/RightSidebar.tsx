import assets, { imagesDummyData } from '../assets/assets'
import type { UserProfile } from '../models/User'

interface RightSidebarProps {
  selectedUser: UserProfile | null
}

const RightSidebar = ({ selectedUser }: RightSidebarProps) => {
  return (
    selectedUser && (
      <div
        className={`bg-customize-2/10 relative w-full overflow-y-scroll text-white ${selectedUser ? 'max-md-hidden' : ''}`}
      >
        <div className="mx-auto flex flex-col items-center gap-2 pt-16 text-xs font-light">
          <img
            src={selectedUser.profilePic || assets.avatar_icon}
            alt="user profile picture"
            className="aspect-square w-29 rounded-full"
          />
          <h1 className="mx-auto flex items-center gap-2 px-10 text-xl font-medium">
            <p className="h-2 w-2 rounded-full bg-green-500"></p>
            {selectedUser.fullName}
          </h1>
          <p className="mx-auto px-10">{selectedUser.bio}</p>
        </div>

        <hr className="my-4 border-[#ffffff50]" />
        <div className="px-5 text-xs">
          <p>Media</p>
          <div className="mt-2 grid max-h-[200px] grid-cols-2 gap-4 overflow-y-scroll opacity-80">
            {imagesDummyData.map((image, index) => (
              <div
                key={index}
                onClick={() => window.open(image)}
                className="cursor-pointer rounded"
              >
                <img src={image} className="h-full rounded-md" />
              </div>
            ))}
          </div>
        </div>
        <button className="absolute bottom-5 left-1/2 -translate-x-1/2 transform cursor-pointer rounded-full border-none bg-linear-to-r from-purple-400 to-violet-600 px-20 py-2 text-sm font-light text-white">
          Sair
        </button>
      </div>
    )
  )
}

export default RightSidebar
