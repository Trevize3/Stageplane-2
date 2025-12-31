export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800/50">
      <div className="flex items-center justify-between px-4 h-16 max-w-lg mx-auto w-full">
        <button className="flex items-center justify-center h-10 w-10 -ml-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-slate-900 dark:text-white">arrow_back</span>
        </button>
        <h2 className="text-lg font-bold tracking-tight text-center flex-1">Channel List</h2>
        <button className="px-2 py-1">
          <p className="text-primary font-bold text-base hover:opacity-80 transition-opacity">Done</p>
        </button>
      </div>
    </header>
  )
}
