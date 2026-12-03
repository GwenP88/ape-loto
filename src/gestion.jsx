import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CircleAlert, CircleCheck, Save, Upload } from 'lucide-react'
import BoutonExport from './components/BoutonExport'
import CadreAffiche from './components/CadreAffiche'
import Formulaire from './components/Formulaire'
import { aujourdhui } from './lib/calculs'
import {
  chargerDernieresDonnees, chiffresModifies, ecrireBrouillon, lireBrouillon, publier, supprimerBrouillon, valider,
} from './lib/gestion'
import './index.css'

const bouton = 'flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2 text-sm font-bold transition-colors disabled:opacity-50'

function PageGestion() {
  const [publiees, setPubliees] = useState(null)
  const [donnees, setDonnees] = useState(null)
  const [jeton, setJeton] = useState('')
  const [message, setMessage] = useState(null)
  const [occupe, setOccupe] = useState(false)
  const afficheRef = useRef(null)

  useEffect(() => {
    chargerDernieresDonnees()
      .then((chargees) => {
        const brouillon = lireBrouillon()
        setPubliees(chargees)
        setDonnees(brouillon ? { ...chargees, ...brouillon } : chargees)
        if (brouillon) setMessage({ ok: true, texte: 'Brouillon de cet appareil restauré. Il n’est pas encore publié.' })
      })
      .catch(() => setMessage({ texte: 'Les données n’ont pas pu être chargées. Rechargez la page.' }))
  }, [])

  if (!donnees) return <p role="status" className="p-8 text-center">{message?.texte ?? 'Chargement…'}</p>

  const erreurs = valider(donnees)
  const invalide = Object.keys(erreurs).length > 0

  // La date de mise à jour ne change que si les chiffres changent.
  const majChiffres = chiffresModifies(donnees, publiees) ? aujourdhui() : publiees.majChiffres
  const apercu = { ...donnees, majChiffres }

  const modifiee = JSON.stringify(donnees) !== JSON.stringify(publiees)
  let etat = modifiee
    ? { texte: 'Modifications non publiées.', Icone: CircleAlert, couleur: 'text-white/80' }
    : { texte: 'Aucune modification en attente.', Icone: CircleCheck, couleur: 'text-white/60' }
  if (message) etat = { texte: message.texte, Icone: message.ok ? CircleCheck : CircleAlert, couleur: message.ok ? 'text-citron' : 'text-jaune' }
  if (invalide) etat = { texte: 'Corrigez les champs signalés pour pouvoir enregistrer.', Icone: CircleAlert, couleur: 'text-jaune' }

  function modifier(changements) {
    setDonnees((actuelles) => ({ ...actuelles, ...changements }))
    setMessage(null)
  }

  function enregistrerBrouillon() {
    try {
      ecrireBrouillon(donnees)
      setMessage({ ok: true, texte: 'Brouillon enregistré sur cet appareil.' })
    } catch {
      setMessage({ texte: 'Le brouillon n’a pas pu être enregistré sur cet appareil.' })
    }
  }

  async function envoyer(evenement) {
    evenement.preventDefault()
    setOccupe(true)
    setMessage(null)
    try {
      const nouvelles = await publier(apercu, jeton.trim())
      setPubliees(nouvelles)
      setDonnees(nouvelles)
      supprimerBrouillon()
      setMessage({ ok: true, texte: 'Affiche enregistrée et publiée. Le lien public sera à jour dans 1 à 2 minutes.' })
    } catch (e) {
      setMessage({ texte: e instanceof TypeError ? 'Connexion à GitHub impossible. Vérifiez votre accès à Internet.' : e.message })
    } finally {
      setOccupe(false)
    }
  }

  async function revenir() {
    if (!window.confirm('Abandonner vos modifications et reprendre la version publiée ?')) return
    try {
      const chargees = await chargerDernieresDonnees()
      supprimerBrouillon()
      setPubliees(chargees)
      setDonnees(chargees)
      setMessage({ ok: true, texte: 'Version publiée rechargée.' })
    } catch {
      setMessage({ texte: 'La version publiée n’a pas pu être rechargée.' })
    }
  }

  return (
    <main className="mx-auto flex lg:max-w-[96rem] flex-col gap-3 p-3 lg:flex-row lg:justify-center lg:gap-4">
      <form onSubmit={envoyer} noValidate className="order-last min-w-0 space-y-2 lg:order-none lg:flex-1 lg:space-y-0">
        <h1 className="text-xl font-black lg:sr-only">Gestion de l’affiche</h1>
        <Formulaire donnees={donnees} erreurs={erreurs} modifier={modifier}>
          <section className="flex flex-1 flex-col justify-between gap-2.5 rounded-xl bg-marine p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <h2 className="text-lg font-bold text-turquoise">Publication</h2>
              <button type="button" onClick={revenir} className="text-sm underline lg:max-xl:text-xs">Revenir à la version publiée</button>
            </div>
            <label className="block text-sm font-medium">
              Jeton GitHub (non conservé)
              <input type="password" name="jeton" autoComplete="current-password" value={jeton}
                onChange={(e) => setJeton(e.target.value)}
                className="mt-1 w-full rounded-lg border border-white/25 bg-nuit px-2 py-1.5 text-base focus:border-turquoise focus:outline-none" />
            </label>
            <button type="submit" disabled={occupe || invalide || !jeton.trim()}
              className={`${bouton} bg-turquoise text-nuit enabled:hover:bg-white`}>
              <Upload size={18} /> {occupe ? 'Publication…' : 'Enregistrer et publier'}
            </button>
            <div className="grid grid-cols-2 gap-2.5">
              <button type="button" disabled={invalide} onClick={enregistrerBrouillon} aria-label="Enregistrer un brouillon"
                className={`${bouton} border border-white/30 enabled:hover:border-white`}>
                <Save size={18} /> Brouillon
              </button>
              <BoutonExport afficheRef={afficheRef} donnees={apercu} className={`${bouton} border border-citron/60 text-citron enabled:hover:border-citron`} />
            </div>
            <div role="status" aria-live="polite"
              className={`flex min-h-11 items-center gap-2 rounded-lg bg-nuit/60 px-3 py-1 text-sm font-semibold ${etat.couleur}`}>
              <etat.Icone className="shrink-0" size={20} />
              {etat.texte}
            </div>
          </section>
        </Formulaire>
      </form>

      <section aria-label="Aperçu" className="w-full lg:w-[max(430px,calc((100dvh-1.5rem)*.75))] lg:max-w-[44vw] lg:shrink-0">
        <CadreAffiche donnees={apercu} afficheRef={afficheRef} />
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><PageGestion /></StrictMode>)
