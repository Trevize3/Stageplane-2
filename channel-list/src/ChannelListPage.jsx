import Header from './components/Header'
import InstrumentList from './components/InstrumentList'
import FloatingActionButtons from './components/FloatingActionButtons'

export default function ChannelListPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-white transition-colors duration-200">
      <Header />
      <main className="flex-1 w-full max-w-lg mx-auto pb-36">
        <div className="px-5 pt-6 pb-4">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-1">Instruments & Channels</h3>
          <p className="text-slate-500 dark:text-[#92a4c9] text-sm leading-relaxed">
            Organize channels by instrument. Assign musicians and color codes to sync with your stage plan.
          </p>
        </div>
        <InstrumentList />
      </main>
      <FloatingActionButtons />
    </div>
  )
}
