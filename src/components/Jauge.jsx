import { pourcentage } from '../lib/calculs'
import { alpha, cadre, useTheme } from '../lib/themes'
import TexteAjuste from './TexteAjuste'

export default function Jauge({ titre, Icone, couleur, bord, obtenus, objectif }) {
  const theme = useTheme()
  const valeur = pourcentage(obtenus, objectif)
  return (
    <div className="h-[184px] w-[470px] px-[26px] pt-[16px]"
      style={{ ...cadre(bord ? { ...theme, principale: bord } : theme, 0.7, 0.22), background: theme.carte, borderRadius: theme.rayon ?? 22 }}>
      <div className="flex h-[84px] items-center justify-between">
        <div className="flex items-center gap-[12px]">
          <Icone size={46} color={couleur} strokeWidth={2} />
          <span className="text-[32px] font-extrabold tracking-[.02em]">{titre}</span>
        </div>
        <TexteAjuste taille={80} largeur={theme.bordure ? 160 : 175} className="font-black leading-none" style={{ color: couleur }}>
          {`${valeur}\u202f%`}
        </TexteAjuste>
      </div>
      <div className="mt-[10px] h-[54px] overflow-hidden rounded-full border-2 p-[5px]"
        style={{ background: theme.fond, borderColor: theme.plat ? theme.texte : alpha(theme.texte, 0.25) }}
        role="progressbar" aria-label={titre} aria-valuenow={Math.min(100, valeur)} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full"
          style={{
            width: `${Math.min(100, valeur)}%`,
            background: couleur,
            boxShadow: valeur > 0 && !theme.plat ? `0 0 16px ${couleur}` : 'none',
          }} />
      </div>
    </div>
  )
}
