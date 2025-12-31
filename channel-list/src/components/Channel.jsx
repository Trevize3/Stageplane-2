import { colorVariants } from '../utils/colorVariants'

export default function Channel({ channel, color }) {
  const { channelNumber, name, mic, stand, phantom } = channel
  const variants = colorVariants[color] || colorVariants['blue-500']

  return (
    <div className={`group relative flex items-center p-3 pl-2 ${variants.channelHoverBg} transition-colors`}>
      <div className={`p-2 text-gray-300 dark:text-gray-600 cursor-grab active:cursor-grabbing ${variants.channelHoverText} transition-colors`}>
        <span className="material-symbols-outlined text-[20px]">drag_indicator</span>
      </div>
      <div className={`h-9 w-9 rounded-lg ${variants.channelBg} ${variants.channelBorder} flex items-center justify-center mr-3 text-sm font-bold ${variants.channelText}`}>
        {channelNumber}
      </div>
      <div className="flex-1 min-w-0 mr-2">
        <div className="flex justify-between items-center mb-1">
          <span className="font-semibold text-sm text-slate-900 dark:text-white truncate">{name}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {mic && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-gray-200 dark:border-white/5">
              {mic === 'DI Box' && <span className="material-symbols-outlined text-[10px] mr-1">settings_input_hdmi</span>}
              {mic}
            </span>
          )}
          {stand && (
            <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${stand === 'No Stand' ? 'bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-500/20' : 'bg-gray-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-gray-200 dark:border-white/5'}`}>
              {stand}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button className={`p-2 transition-colors ${phantom ? 'text-yellow-500 dark:text-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.3)]' : 'text-gray-300 dark:text-gray-600 hover:text-yellow-400 dark:hover:text-yellow-400'}`} title="Phantom Power">
          <span className={`material-symbols-outlined ${phantom ? 'icon-filled' : ''} text-[18px]`}>bolt</span>
        </button>
        <button className={`p-2 text-gray-300 dark:text-gray-600 ${variants.channelHoverText} transition-colors`}>
          <span className="material-symbols-outlined text-[20px]">chevron_right</span>
        </button>
      </div>
    </div>
  )
}
