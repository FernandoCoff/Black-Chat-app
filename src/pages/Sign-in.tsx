import { useState } from 'react'
import assets from '../assets/assets'

function SignIn() {
  const [currentState, setCurrentState] = useState('Entrar')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bio, setBio] = useState('')
  const [isDataSubmitted, setIsDataSubmitted] = useState(false)

  const onSubmitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (currentState === 'Cadastrar' && !isDataSubmitted) {
      setIsDataSubmitted(true)
      return
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center gap-8 bg-cover bg-center backdrop-blur-2xl max-md:flex-col sm:justify-evenly">
      {/*   LEFT   */}
      <img
        src={assets.logo_big}
        alt="logo-image"
        className="w-[min(30vw,250px)]"
      />
      {/*   RIGHT   */}
      <form
        onSubmit={onSubmitHandler}
        className="flex min-w-[400px] flex-col gap-6 rounded-lg border-2 border-gray-500 bg-white/8 p-6 text-white shadow-lg"
      >
        <h2 className="flex items-center justify-between text-2xl font-medium">
          {currentState}
          {isDataSubmitted && (
            <img
              onClick={() => setIsDataSubmitted(false)}
              src={assets.arrow_icon}
              alt="arrow icon"
              className="w-5 cursor-pointer"
            />
          )}
        </h2>

        {currentState === 'Cadastrar' && !isDataSubmitted && (
          <input
            onChange={({ target }) => setFullName(target.value)}
            value={fullName}
            type="text"
            className="rounded-md border border-gray-500 p-2 focus:outline-none"
            placeholder="Nome Completo"
            required
          />
        )}

        {!isDataSubmitted && (
          <>
            <input
              onChange={({ target }) => setEmail(target.value)}
              value={email}
              type="email"
              placeholder="Email"
              required
              className="foucs:outline-none rounded-md border border-gray-500 p-2 focus:ring-2 focus:ring-indigo-500"
            />
            <input
              onChange={({ target }) => setPassword(target.value)}
              value={password}
              type="password"
              placeholder="Senha"
              required
              className="foucs:outline-none rounded-md border border-gray-500 p-2 focus:ring-2 focus:ring-indigo-500"
            />
          </>
        )}

        {currentState === 'Cadastrar' && isDataSubmitted && (
          <textarea
            rows={4}
            placeholder="Adicionar Biografia"
            required
            onChange={({ target }) => setBio(target.value)}
            value={bio}
            className="resize-none rounded-md border border-gray-500 p-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          ></textarea>
        )}

        <button
          type="submit"
          className="cursor-pointer rounded-md bg-linear-to-r from-purple-400 to-violet-600 py-3 text-white"
        >
          {currentState === 'Cadastrar' ? 'Criar Conta' : 'Entrar Agora'}
        </button>

        <div className="flex flex-col gap-2 text-center">
          {currentState === 'Cadastrar' ? (
            <p className="text-sm text-gray-400">
              Já tem uma conta?{' '}
              <span
                onClick={() => setCurrentState('Entrar')}
                className="cursor-pointer text-violet-500"
              >
                Entre aqui.
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-400">
              Precisando de uma conta?{' '}
              <span
                onClick={() => setCurrentState('Cadastrar')}
                className="cursor-pointer text-violet-500"
              >
                Registre-se.
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  )
}

export default SignIn
