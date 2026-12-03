import { useState } from 'react'
import { Download } from 'lucide-react'
import { exporterAffiche } from '../lib/exporter'

// Sans « discret », le bouton porte un libellé et prend l'apparence passée en className.
export default function BoutonExport({ afficheRef, donnees, discret = false, className }) {
  const [etat, setEtat] = useState('')

  async function exporter() {
    setEtat('cours')
    try {
      await exporterAffiche(afficheRef.current, donnees.dateLoto.slice(0, 4))
      setEtat('')
    } catch {
      setEtat('erreur')
    }
  }

  return (
    <div className={discret ? 'text-right' : ''}>
      <button type="button" onClick={exporter} disabled={etat === 'cours'}
        aria-label="Télécharger l’affiche" title="Télécharger l’affiche"
        className={discret
          ? 'inline-flex size-11 items-center justify-center rounded-full text-white/60 hover:text-white focus-visible:text-white disabled:animate-pulse'
          : className}>
        <Download size={discret ? 20 : 18} />
        {!discret && (etat === 'cours' ? 'Création…' : 'Télécharger')}
      </button>
      {etat === 'erreur' && <p role="alert" className="mt-2 text-sm text-jaune">L’image n’a pas pu être créée. Réessayez.</p>}
    </div>
  )
}
