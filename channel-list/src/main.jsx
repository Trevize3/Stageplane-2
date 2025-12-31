import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ChannelListPage from './ChannelListPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChannelListPage />
  </StrictMode>,
)
