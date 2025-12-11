import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './config/global.jsx'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider theme={{ token: { colorPrimary: "#00278D" } }}>
        <App />
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
)
