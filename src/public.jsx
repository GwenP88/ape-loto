import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import BoutonExport from './components/BoutonExport'
import CadreAffiche from './components/CadreAffiche'
import { chargerDonnees } from './lib/donnees'
import './index.css'

function PagePublique() {
  const [donnees, setDonnees] = useState(null)
  const [erreur, setErreur] = useState(false)
  const afficheRef = useRef(null)

  useEffect(() => {
    chargerDonnees().then(setDonnees).catch(() => setErreur(true))
  }, [])

  if (erreur) return <p role="alert" className="p-8 text-center">L’affiche est momentanément indisponible. Rechargez la page.</p>
  if (!donnees) return null

  return (
    <main className="mx-auto w-full max-w-[min(800px,calc((100svh-76px)*.75))] min-w-[min(100%,480px)] p-2 pb-4 sm:p-4">
      <CadreAffiche donnees={donnees} afficheRef={afficheRef} />
      <BoutonExport afficheRef={afficheRef} donnees={donnees} discret />
    </main>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><PagePublique /></StrictMode>)
