import { useLayoutEffect, useRef } from 'react'

// Texte sur une ligne, réduit automatiquement s'il dépasse la largeur disponible.
export default function TexteAjuste({ children, taille, largeur, className = '', style }) {
  const ref = useRef(null)

  useLayoutEffect(() => {
    let actif = true
    const ajuster = () => {
      const el = ref.current
      if (!actif || !el) return
      el.style.fontSize = `${taille}px`
      const ratio = largeur / el.offsetWidth
      if (ratio < 1) el.style.fontSize = `${Math.floor(taille * ratio * 10) / 10}px`
    }
    ajuster()
    document.fonts.ready.then(ajuster)
    return () => { actif = false }
  }, [children, taille, largeur])

  return (
    <span ref={ref} className={`inline-block whitespace-nowrap ${className}`} style={style}>
      {children}
    </span>
  )
}
