import Instrument from './Instrument'

const instruments = [
  {
    name: 'Drums',
    musician: 'Marco',
    color: 'blue-500',
    channels: [
      {
        channelNumber: 1,
        name: 'Kick Drum',
        mic: 'Audix D6',
        stand: 'Short Boom',
        phantom: false,
      },
      {
        channelNumber: 2,
        name: 'Snare Top',
        mic: 'SM57',
        stand: null,
        phantom: false,
      },
    ],
  },
  {
    name: 'Bass Guitar',
    musician: 'Giulia',
    color: 'orange-500',
    channels: [
      {
        channelNumber: 3,
        name: 'Bass DI',
        mic: 'DI Box',
        stand: 'No Stand',
        phantom: true,
      },
    ],
  },
  {
    name: 'Lead Vocals',
    musician: 'Jane Doe',
    color: 'purple-500',
    channels: [
      {
        channelNumber: 4,
        name: 'Main Vox',
        mic: 'Beta 58A',
        stand: 'Straight',
        phantom: false,
      },
    ],
  },
]

export default function InstrumentList() {
  return (
    <div className="px-4 space-y-5 mt-2">
      {instruments.map((instrument) => (
        <Instrument key={instrument.name} instrument={instrument} />
      ))}
    </div>
  )
}
