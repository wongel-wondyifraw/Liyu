import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ConfigProvider } from 'antd'

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#ff85c0', // dust-rose accent
              colorBgBase: '#fff0f6',   // cream-white / soft-blush background
              colorTextBase: '#4A2C2A', // deep-cocoa text
              fontFamily: '"Inter", sans-serif',
            },
            components: {
              Typography: {
                fontFamily: '"Playfair Display", serif'
              }
            }
          }}
        >
            <App />
        </ConfigProvider>
    </React.StrictMode>,
)
