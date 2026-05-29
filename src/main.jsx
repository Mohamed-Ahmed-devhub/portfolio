// src/main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Apply saved prefs before render
const savedAc = localStorage.getItem('ma_ac') || 'violet'
const savedFs = localStorage.getItem('ma_fs')
const savedLang = localStorage.getItem('ma_lang') || 'en'
document.documentElement.dataset.ac = savedAc
if (savedFs) document.documentElement.style.fontSize = savedFs + 'px'
document.documentElement.lang = savedLang
document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr'
if (localStorage.getItem('ma_na') === '1') document.body.classList.add('na')
if (localStorage.getItem('ma_nc') === '1') document.body.classList.add('nc')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
