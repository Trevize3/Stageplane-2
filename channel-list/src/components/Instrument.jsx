import Channel from './Channel'
import { colorVariants } from '../utils/colorVariants'

export default function Instrument({ instrument }) {
  const { name, musician, color, channels } = instrument
  const variants = colorVariants[color] || colorVariants['blue-500']

  return (
    <div className="bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-gray-200 dark:border-gray-800/60 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50/50 dark:bg-white/[0.02] border-b border-gray-100 dark:border-gray-800/60">
        <div className="flex items-center gap-3">
          <div className={`h-8 w-1.5 rounded-full ${variants.bg} ${variants.shadow}`}></div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">{name}</h3>
            <div className="flex items-center gap-1.5 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="material-symbols-outlined text-[14px]">person</span>
              <span className="font-medium">{musician}</span>
            </div>
          </div>
        </div>
        <button className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-gray-200 dark:hover:bg-white/10 text-slate-400 dark:text-slate-500 transition-colors">
          <span className="material-symbols-outlined text-[20px]">edit</span>
        </button>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-800/60">
        {channels.map((channel) => (
          <Channel key={channel.channelNumber} channel={channel} color={color} />
        ))}
      </div>
      <button className={`w-full py-3 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 ${variants.buttonHover} transition-colors border-t border-gray-100 dark:border-gray-800/60`}>
        <span className="material-symbols-outlined text-[18px]">add_circle</span> Add Channel to {name}
      </button>
    </div>
  )
}
