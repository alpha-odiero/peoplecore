import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/lib/auth'
import { AuthLogo } from '@/components/ui/AuthLogo'
import { SeoHead, REGISTER_SEO } from '@/components/seo/SeoHead'

export function RegisterPage() {
  const { isAuthenticated, register } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [tenantName, setTenantName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    try {
      await register(name, tenantName, email, password)
      toast.success('Workspace created')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to create account')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-[100svh] overflow-x-hidden bg-slate-950">
      <SeoHead {...REGISTER_SEO} />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(249,115,22,0.25),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(251,146,60,0.18),_transparent_50%)]" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col lg:flex-row">
        <div className="hidden flex-1 flex-col justify-center px-6 py-12 sm:px-10 lg:flex lg:px-16">
          <div className="max-w-xl">
            <AuthLogo />
            <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-brand-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Get started in minutes</div>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">Create your <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">workspace.</span></h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg">Set up your admin account and start managing employees, departments, and HR workflows in one place.</p>
          </div>
        </div>

        <div className="flex flex-1 items-start justify-center px-4 py-6 sm:px-6 sm:py-10 lg:items-center lg:px-16 lg:py-12">
          <div className="w-full max-w-md rounded-[1.75rem] border border-white/10 bg-white/[0.97] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:rounded-[2rem] sm:p-8 lg:p-10">
            <div className="mb-6 flex justify-center lg:hidden">
              <AuthLogo variant="auto" />
            </div>
            <div className="mb-7 sm:mb-8">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Create account</h2>
              <p className="mt-2 text-sm text-slate-600">Set up your workspace and admin account.</p>
            </div>
            <form className="space-y-5" onSubmit={onSubmit}>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Full name</span><input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[16px] outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 sm:text-sm" placeholder="Your name" required /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Workspace name</span><input value={tenantName} onChange={(e) => setTenantName(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[16px] outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 sm:text-sm" placeholder="Acme Inc." required /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-[16px] outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 sm:text-sm" placeholder="you@company.com" autoComplete="email" required /></label>
              <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">Password</span><div className="relative"><input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 pr-12 text-[16px] outline-none transition focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10 sm:text-sm" placeholder="Create a password" autoComplete="new-password" minLength={12} required /><button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:text-slate-700">{showPw ? 'Hide' : 'Show'}</button></div></label>
              <button type="submit" disabled={loading} className="w-full rounded-xl bg-gradient-to-r from-brand-600 to-brand-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:shadow-xl hover:shadow-brand-600/30 disabled:opacity-60">{loading ? 'Creating account...' : 'Create account'}</button>
            </form>
            <div className="mt-7 border-t border-slate-100 pt-6 text-center sm:mt-8"><p className="text-sm text-slate-600">Already have an account? <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link></p></div>
          </div>
        </div>
      </div>
    </div>
  )
}
