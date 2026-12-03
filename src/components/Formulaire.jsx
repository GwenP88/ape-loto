import ChoixTheme from './ChoixTheme'

const champ = 'mt-1 w-full rounded-lg border border-white/25 bg-nuit px-2 py-1.5 text-base text-white lg:max-xl:text-sm [color-scheme:dark] focus:border-turquoise focus:outline-none aria-invalid:border-jaune'

function Groupe({ titre, etirer = false, children }) {
  return (
    <fieldset className={`flex flex-col rounded-xl bg-marine p-3 ${etirer ? 'flex-1' : ''}`}>
      <legend className="float-left mb-1.5 text-lg font-bold text-turquoise">{titre}</legend>
      <div className="clear-both grid flex-1 content-evenly gap-x-3 gap-y-2 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

export default function Formulaire({ donnees, erreurs, modifier, children }) {
  // Fonction de rendu (et non composant) : le focus est conservé pendant la saisie.
  const entree = (cle, libelle, type = 'text', large = false) => {
    const nombre = type === 'number'
    const valeur = donnees[cle]
    return (
      <label className={`block text-sm font-medium lg:max-xl:text-xs ${large ? 'sm:col-span-2' : ''}`}>
        {libelle}
        <input className={champ} type={type} name={cle} value={valeur ?? ''}
          {...(nombre ? { min: cle.startsWith('objectif') ? 1 : 0, step: 1, inputMode: 'numeric' } : { maxLength: 60 })}
          aria-invalid={Boolean(erreurs[cle])}
          onChange={({ target }) =>
            modifier({ [cle]: nombre ? (target.value === '' ? null : Number(target.value)) : target.value })} />
        {erreurs[cle] && <span className="mt-1 block text-jaune">{erreurs[cle]}</span>}
      </label>
    )
  }

  return (
    <div className="grid gap-3 lg:h-full lg:grid-cols-2">
      <div className="flex min-w-0 flex-col gap-3">
        <Groupe titre="Avancement">
          {entree('lots', 'Lots obtenus', 'number')}
          {entree('objectifLots', 'Objectif de lots', 'number')}
          {entree('encarts', 'Encarts obtenus', 'number')}
          {entree('objectifEncarts', 'Objectif d’encarts', 'number')}
        </Groupe>
        <ChoixTheme valeur={donnees.theme} choisir={(theme) => modifier({ theme })} />
      </div>
      <div className="flex min-w-0 flex-col gap-3">
        <Groupe titre="Événement" etirer>
          {entree('titre', 'Grand titre')}
          {entree('sousTitre', 'Sous-titre (ticket)')}
          {entree('dateLoto', 'Date du loto', 'date')}
          {entree('dateLimite', 'Date limite', 'date')}
          {entree('lieu', 'Lieu', 'text', true)}
        </Groupe>
        {children}
      </div>
    </div>
  )
}
