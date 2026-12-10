import { profile } from "@/data/portfolio"

export default function Footer() {
  return (
    <footer className="border-t border-slate-700 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
