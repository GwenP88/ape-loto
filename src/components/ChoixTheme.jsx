import { THEMES, lireTheme } from '../lib/themes'

export default function ChoixTheme({ valeur, choisir }) {
  const actif = lireTheme(valeur)
  return (
    <div role="radiogroup" aria-labelledby="titre-style" className="flex flex-1 flex-col rounded-xl bg-marine p-3">
      <h2 id="titre-style" className="mb-1.5 text-lg font-bold text-turquoise">Style de l’affiche</h2>
      <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-2 sm:grid-cols-3">
        {Object.entries(THEMES).map(([cle, theme]) => (
          <label key={cle}
            className="relative flex cursor-pointer flex-col rounded-lg border-2 border-white/20 p-1.5 text-sm leading-tight font-semibold lg:max-xl:text-xs has-checked:border-turquoise has-focus-visible:outline-2 has-focus-visible:outline-white">
            <input type="radio" name="theme" value={cle} checked={theme === actif} onChange={() => choisir(cle)} className="sr-only" />
            <span className="mb-1 flex min-h-8 flex-1 items-center justify-center gap-1.5 rounded-md" style={{ background: theme.fond }}>
              {[theme.principale, theme.accent, theme.eclat].map((couleur) => (
                <span key={couleur} className="size-4 rounded-full lg:max-xl:size-3" style={{ background: couleur }} />
              ))}
            </span>
            {theme.nom}
          </label>
        ))}
      </div>
    </div>
  )
}
