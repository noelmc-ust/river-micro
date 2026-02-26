import { GalleryVerticalEnd } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-2 self-center font-medium text-white">
          <div className="flex size-8 items-center justify-center rounded-md bg-gold text-black">
            <GalleryVerticalEnd className="size-5" />
          </div>
          LA RIVERA
        </div>
        
        <div className="rounded-xl border border-white/10 bg-surface p-8 shadow-2xl">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
            <p className="text-sm text-muted-foreground mt-2">Enter your details to join the boutique</p>
          </div>
          
          <form className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Full Name</label>
              <input className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold" placeholder="Noel Manuel" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium leading-none">Email</label>
              <input type="email" className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold" placeholder="m@example.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Password</label>
                <input type="password" className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium leading-none">Confirm</label>
                <input type="password" className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm" />
              </div>
            </div>
            <button className="w-full bg-gold py-2 rounded-md font-bold text-black hover:bg-gold/90 transition-colors">
              Create Account
            </button>
          </form>
          
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account? <a href="/login" className="underline hover:text-gold">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  )
}