import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import assets from '../assets/assets'

const Profile = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [name, setName] = useState('Martin Johnson')
  const [bio, setBio] = useState('Olá, eu estou usando o QuickChat!')
  const navigate = useNavigate()

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-cover bg-no-repeat">
      <div className="flex w-5/6 max-w-2xl items-center justify-between rounded-lg border-2 border-gray-600 text-gray-300 backdrop-blur-2xl max-sm:flex-col-reverse">
        <form
          onSubmit={handleSubmit}
          className="flex flex-1 flex-col gap-5 p-10"
        >
          <h3 className="text-lg">Editar Perfil</h3>
          <label
            htmlFor="avatar"
            className="flex cursor-pointer items-center gap-3"
          >
            <input
              onChange={({ target }) =>
                setSelectedImage(target.files?.[0] || null)
              }
              type="file"
              id="avatar"
              accept="image/png, image/jpeg, image/jpg"
              hidden
            />
            <img
              src={
                selectedImage
                  ? URL.createObjectURL(selectedImage)
                  : assets.avatar_icon
              }
              alt="avatar image"
              className={`h-12 w-12 ${selectedImage && 'rounded-full'}`}
            />
            Alterar foto de perfil
          </label>
          <input
            onChange={({ target }) => setName(target.value)}
            value={name}
            className="border-gray500 rounded-md border p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            type="text"
            placeholder="Nome"
            required
          />
          <textarea
            rows={4}
            placeholder="Adicionar Biografia"
            required
            onChange={({ target }) => setBio(target.value)}
            value={bio}
            className="resize-none rounded-md border border-gray-500 p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          ></textarea>
          <button
            className="text-md cursor-pointer rounded-full bg-linear-to-r from-purple-400 to-violet-600 p-2 text-white"
            type="submit"
          >
            Salvar Alterações
          </button>
        </form>
        <img
          src={assets.logo_icon}
          alt="arrow button"
          className="mx-10 aspect-square max-w-35 max-sm:mt-10"
        />
      </div>
    </div>
  )
}

export default Profile
