import { login, signup } from './actions'

export const dynamic = 'force-dynamic';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const resolvedParams = await searchParams;

  return (
    <div className="flex items-center justify-center min-h-screen p-4 sm:p-0">
      <div className="glass-card w-full max-w-md">
        <div className="mb-6 pb-2 text-center border-b border-white/10">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Supermarket Auth
          </h1>
        </div>
        
        <form className="flex flex-col gap-5">
          <div>
            <label className="form-label" htmlFor="email">Email:</label>
            <input className="form-input" id="email" name="email" type="email" required />
          </div>
          <div>
            <label className="form-label" htmlFor="password">Password:</label>
            <input className="form-input" id="password" name="password" type="password" required />
          </div>
          
          <div className="flex flex-col gap-3 mt-4">
            <button className="btn btn-primary w-full" formAction={login}>Log In</button>
            <button className="btn btn-secondary w-full" formAction={signup}>Sign Up</button>
          </div>
          
          {resolvedParams?.message && (
            <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center font-medium">
              {resolvedParams.message}
            </div>
          )}
        </form>
      </div>
    </div>
  )
}
