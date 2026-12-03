import { useEffect, useState } from 'react'
import { Timer } from 'lucide-react'
import { aujourdhui, dateValide, formaterDate, joursRestants } from '../lib/calculs'
import { alpha, cadre, useTheme } from '../lib/themes'

function contenu(jours) {
  if (jours < 0) return ['COLLECTE TERMINÉE', 'MERCI !', 'À TOUTES LES FAMILLES MOBILISÉES']
  if (jours === 0) return ["C'EST LE", 'DERNIER JOUR', 'POUR RÉUNIR LES LOTS ET ENCARTS INDISPENSABLES']
  if (jours <= 15) return ['DERNIÈRE LIGNE DROITE : PLUS QUE', null, 'POUR RÉUNIR LES LOTS ET ENCARTS INDISPENSABLES']
  return ['PLUS QUE', null, 'POUR RÉUNIR LES LOTS ET ENCARTS INDISPENSABLES']
}

export default function CompteARebours({ dateLimite }) {
  const theme = useTheme()
  const [jour, setJour] = useState(aujourdhui)

  // Passage à minuit si la page reste ouverte.
  useEffect(() => {
    const minuteur = setInterval(() => setJour(aujourdhui()), 30_000)
    return () => clearInterval(minuteur)
  }, [])

  const valide = dateValide(dateLimite)
  const jours = valide ? joursRestants(dateLimite, jour) : 0
  const [avant, message, apres] = contenu(jours)

  return (
    <div className="flex h-[256px] w-[960px] flex-col items-center justify-center"
      style={{
        ...cadre(theme, 1, 0.45),
        background: theme.cadre ?? theme.fond,
        borderRadius: theme.rayon ?? 26,
        color: theme.cadreTexte ?? theme.texte,
        ...(theme.cadreBord && { border: theme.cadreBord, boxShadow: `0 8px 18px ${alpha(theme.texte, 0.35)}` }),
      }}>
      <div className="flex items-center gap-[14px] text-[28px] leading-none font-bold">
        <Timer size={34} color={theme.cadreTexte ?? theme.principale} strokeWidth={2} />
        {avant}
      </div>
      <span className="mt-[8px] -skew-x-10 leading-[88px] font-black whitespace-nowrap"
        style={{ fontSize: message ? 96 : 110, color: theme.compte, textShadow: theme.plat ? `4px 4px 0 ${theme.eclat}` : `0 0 24px ${alpha(theme.compte, theme.ombre ?? 0.4)}` }}>
        {message ?? `${jours} ${jours > 1 ? 'JOURS' : 'JOUR'}`}
      </span>
      <span className="mt-[12px] text-[28px] leading-none font-bold">{apres}</span>
      {valide && (
        <span className="mt-[10px] text-[24px] leading-none font-medium opacity-75">
          Date limite : {formaterDate(dateLimite)}
        </span>
      )}
    </div>
  )
}
