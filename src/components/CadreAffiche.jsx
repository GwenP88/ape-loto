import { useLayoutEffect, useRef, useState } from 'react'
import Affiche from './Affiche'

// Adapte l'affiche à la largeur disponible sans modifier sa composition.
export default function CadreAffiche({ donnees, afficheRef }) {
  const cadre = useRef(null)
  const [echelle, setEchelle] = useState(0)

  useLayoutEffect(() => {
    const mesurer = () => setEchelle(cadre.current.clientWidth / 1080)
    mesurer()
    const observateur = new ResizeObserver(mesurer)
    observateur.observe(cadre.current)
    return () => observateur.disconnect()
  }, [])

  return (
    <div ref={cadre} className="relative aspect-3/4 w-full overflow-hidden rounded-lg">
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${echelle})` }}>
        <Affiche donnees={donnees} ref={afficheRef} />
      </div>
    </div>
  )
}
