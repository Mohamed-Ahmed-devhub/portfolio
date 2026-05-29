// src/hooks/useLang.js
import { useState, useEffect, useCallback } from 'react'
import { content } from '../data/content'

export function useLang() {
  const [lang, setLang] = useState(() => localStorage.getItem('ma_lang') || 'en')
  const t = content[lang]

  const toggle = useCallback(() => {
    setLang(prev => {
      const next = prev === 'en' ? 'ar' : 'en'
      localStorage.setItem('ma_lang', next)
      return next
    })
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir  = t.dir
    document.body.dir              = t.dir
    // Switch font class
    document.body.style.fontFamily = lang === 'ar'
      ? '"Cairo", sans-serif'
      : '"Plus Jakarta Sans", sans-serif'
  }, [lang, t.dir])

  return { lang, t, toggle, isAr: lang === 'ar' }
}
