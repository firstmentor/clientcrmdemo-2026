
import { useState } from 'react'
import { Eye, EyeOff, Lock, Mail } from 'lucide-react'

function Login() {

  const [showPassword, setShowPassword] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

//   const handleLogin = (e) => {
//     e.preventDefault()

//     console.log('Email:', email)
//     console.log('Password:', password)

//     alert('Login UI Working!')
//   }
  const handleLogin = (e) => {
  e.preventDefault()

  // Temporary testing token
  localStorage.setItem('token', 'demo-token')

  window.location.href = '/'
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Logo */}
        <div className="text-center mb-8">

          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Lock size={32} className="text-white" />
          </div>

          <h1 className="text-3xl font-bold text-slate-800">
            PNINFOSYS
          </h1>

          <p className="text-slate-500 mt-2">
            CRM Management System
          </p>

        </div>

        {/* Heading */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-800">
            Welcome Back!
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Please login to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>

            <div className="relative">

              <Mail className="absolute left-3 top-3 text-slate-400" size={20} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded-lg py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

            </div>
          </div>

          {/* Password */}
          <div className="mb-5">

            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>

            <div className="relative">

              <Lock className="absolute left-3 top-3 text-slate-400" size={20} />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 rounded-lg py-3 pl-11 pr-12 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>

            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between mb-6">

            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input type="checkbox" className="accent-blue-600" />
              Remember Me
            </label>

            <a href="#" className="text-sm text-blue-600 hover:underline">
              Forgot Password?
            </a>

          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
          </button>

        </form>

        <p className="text-center text-sm text-slate-400 mt-8">
          © 2026 PNINFOSYS. All rights reserved.
        </p>

      </div>

    </div>
  )
}

export default Login
