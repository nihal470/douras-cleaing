'use client'

import { createContext, useContext, useCallback, useEffect, useRef, useState } from 'react'

type Lang = 'en' | 'ar'

interface LanguageContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  toggle: () => void
  isTranslating: boolean
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const STORAGE_KEY = 'douras-lang'
const CACHE_KEY = 'douras-translations-ar'

/* ---------- translation cache (persisted) ---------- */
function loadCache(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}')
  } catch {
    return {}
  }
}

let memoryCache: Record<string, string> = {}

function saveCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(memoryCache))
  } catch {
    /* ignore quota errors */
  }
}

/* Translate a single string to Arabic via the free Google gtx endpoint. */
async function translateString(text: string): Promise<string> {
  const key = text.trim()
  if (memoryCache[key]) return memoryCache[key]
  try {
    const url =
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t&q=' +
      encodeURIComponent(key)
    const res = await fetch(url)
    if (!res.ok) throw new Error('translate failed')
    const data = await res.json()
    const translated: string = (data?.[0] || []).map((seg: unknown[]) => seg?.[0] || '').join('')
    const result = translated || text
    memoryCache[key] = result
    return result
  } catch {
    return text
  }
}

/* Run async tasks with limited concurrency. */
async function pool<T>(items: T[], limit: number, worker: (item: T) => Promise<void>) {
  const queue = [...items]
  const runners = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) {
      const item = queue.shift()!
      await worker(item)
    }
  })
  await Promise.all(runners)
}

/* ---------- DOM walking ---------- */
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA', 'SVG', 'PATH'])
const hasLetters = (s: string) => /[A-Za-z\u00C0-\u024F]/.test(s)

/* Map of text node -> original English content, so we can restore. */
const originals = new WeakMap<Text, string>()

function collectTextNodes(root: Node): Text[] {
  const nodes: Text[] = []
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = (node as Text).parentElement
      if (!parent) return NodeFilter.FILTER_REJECT
      if (SKIP_TAGS.has(parent.tagName)) return NodeFilter.FILTER_REJECT
      if (parent.closest('[data-no-translate], [translate="no"]')) return NodeFilter.FILTER_REJECT
      const value = node.nodeValue || ''
      if (!value.trim() || !hasLetters(value)) return NodeFilter.FILTER_REJECT
      return NodeFilter.FILTER_ACCEPT
    },
  })
  let n: Node | null
  while ((n = walker.nextNode())) nodes.push(n as Text)
  return nodes
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  const [isTranslating, setIsTranslating] = useState(false)
  const applyingRef = useRef(false)
  const observerRef = useRef<MutationObserver | null>(null)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  /* Translate every eligible text node under root into Arabic. */
  const translateTree = useCallback(async (root: Node) => {
    const nodes = collectTextNodes(root).filter((node) => {
      const current = node.nodeValue || ''
      // already translated (differs from stored original) -> skip
      if (originals.has(node) && originals.get(node) !== current) return false
      return true
    })
    if (!nodes.length) return

    // store originals + gather unique strings
    const uniques = new Set<string>()
    nodes.forEach((node) => {
      const val = node.nodeValue || ''
      if (!originals.has(node)) originals.set(node, val)
      uniques.add(val.trim())
    })

    await pool([...uniques], 6, async (text) => {
      await translateString(text)
    })

    applyingRef.current = true
    nodes.forEach((node) => {
      const original = originals.get(node) || node.nodeValue || ''
      const leading = original.match(/^\s*/)?.[0] ?? ''
      const trailing = original.match(/\s*$/)?.[0] ?? ''
      const translated = memoryCache[original.trim()]
      if (translated) node.nodeValue = leading + translated + trailing
    })
    saveCache()
    applyingRef.current = false
  }, [])

  /* Restore all nodes back to their stored English originals. */
  const restoreTree = useCallback(() => {
    applyingRef.current = true
    const nodes = collectTextNodes(document.body)
    nodes.forEach((node) => {
      if (originals.has(node)) node.nodeValue = originals.get(node)!
    })
    applyingRef.current = false
  }, [])

  const applyLang = useCallback(
    async (next: Lang) => {
      const html = document.documentElement
      html.lang = next
      html.dir = next === 'ar' ? 'rtl' : 'ltr'

      if (next === 'ar') {
        setIsTranslating(true)
        await translateTree(document.body)
        setIsTranslating(false)
      } else {
        restoreTree()
      }
    },
    [translateTree, restoreTree],
  )

  const setLang = useCallback(
    (next: Lang) => {
      setLangState(next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
        document.cookie = `${STORAGE_KEY}=${next}; path=/; max-age=31536000; samesite=lax`
      } catch {
        /* ignore */
      }
      void applyLang(next)
    },
    [applyLang],
  )

  const toggle = useCallback(() => setLang(lang === 'en' ? 'ar' : 'en'), [lang, setLang])

  /* Initial load: read persisted preference and apply. */
  useEffect(() => {
    memoryCache = loadCache()
    const stored = (localStorage.getItem(STORAGE_KEY) as Lang | null) || 'en'
    setLangState(stored)
    void applyLang(stored)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Keep translating dynamically-added content while in Arabic mode. */
  useEffect(() => {
    if (lang !== 'ar') {
      observerRef.current?.disconnect()
      observerRef.current = null
      return
    }
    const observer = new MutationObserver((mutations) => {
      if (applyingRef.current) return
      const hasNew = mutations.some(
        (m) => m.addedNodes.length > 0 || m.type === 'characterData',
      )
      if (!hasNew) return
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => {
        void translateTree(document.body)
      }, 150)
    })
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    })
    observerRef.current = observer
    return () => observer.disconnect()
  }, [lang, translateTree])

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggle, isTranslating }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
