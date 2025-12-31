export default function FloatingActionButtons() {
  return (
    <div className="fixed bottom-0 z-50 w-full bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark dark:to-transparent pt-10 pb-6 px-6 pointer-events-none">
      <div className="max-w-lg mx-auto flex items-center justify-between pointer-events-auto">
        <button className="h-12 w-12 rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-gray-400 shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined">playlist_add</span>
        </button>
        <button className="flex-1 mx-4 h-14 rounded-full bg-primary text-white font-bold text-lg shadow-xl shadow-primary/30 flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-[0.98] transition-all">
          <span className="material-symbols-outlined text-2xl">add</span>
          Add Instrument
        </button>
        <button className="h-12 w-12 rounded-full bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-slate-600 dark:text-gray-400 shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>
    </div>
  )
}
