import { BusFront, CalendarDays, Gift, Ticket } from 'lucide-react'
import { formaterDate } from '../lib/calculs'
import CompteARebours from './CompteARebours'
import { Boule, Fond, LogoTemporaire, Orbite } from './Decor'
import Jauge from './Jauge'
import { alpha, lireTheme, ThemeContext } from '../lib/themes'
import { ETIQUETTES } from './Motifs'
import TexteAjuste from './TexteAjuste'

const bloc = 'absolute inset-x-0 flex justify-center'

// Affiche dessinée à taille réelle (1080 × 1440) ; CadreAffiche se charge de la mise à l'échelle.
export default function Affiche({ donnees, ref }) {
  const theme = lireTheme(donnees.theme)
  const etiquette = theme.etiquette ?? 'ticket'
  // Style BD : contour net et ombre décalée, sinon relief en dégradé et lueur.
  const ombreTitre = theme.contour && !theme.relief.length
    ? [[-6, 0], [6, 0], [0, -6], [0, 6], [-4, -4], [4, -4], [-4, 4], [4, 4], [8, 8], [11, 11], [14, 14]]
        .map(([x, y]) => `${x}px ${y}px 0 ${theme.contour}`).join(', ')
    : theme.contourTitre
      ? [...Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI) / 8
          return `${(9 * Math.cos(a)).toFixed(1)}px ${(9 * Math.sin(a)).toFixed(1)}px 0 ${theme.contourTitre}`
        }), `0 16px 22px ${alpha(theme.texte, 0.45)}`].join(', ')
    : [
        ...theme.relief.map((couleur, i) => `${(i + 1) * (theme.reliefX ?? 0)}px ${(i + 1) * (theme.pasRelief ?? 2)}px 0 ${couleur}`),
        `0 22px 30px ${alpha('#000000', theme.ombre ?? 0.6)}`,
        `0 0 60px ${alpha(theme.principale, 0.35)}`,
      ].join(', ')

  return (
    <ThemeContext value={theme}>
      <article ref={ref} className="relative h-[1440px] w-[1080px] overflow-hidden font-sans"
        style={{ background: theme.fond, color: theme.texte }}>
        <Fond />

        {/* 1. Identité */}
        <header className={`${bloc} top-[18px] h-[136px] pr-[90px] items-center gap-[22px]`}>
          {donnees.logo ? (
            <img src={donnees.logo} alt="Logo de l'association" className="h-[136px] w-auto max-w-[240px] object-contain" />
          ) : (
            <LogoTemporaire />
          )}
          <TexteAjuste taille={32} largeur={500} className="font-bold">{donnees.association}</TexteAjuste>
        </header>

        {/* 2. Titre */}
        {!theme.sansOrbite && <Orbite />}
        <Boule role="accent" numero={28} x={926} y={62} taille={122} angle={12} />
        <Boule role="principale" numero={7} x={30} y={354} taille={158} angle={-14} />
        <h1 className={`${bloc} top-[224px] h-[298px] items-center`}>
          <TexteAjuste taille={284} largeur={800}
            className="-rotate-5 -skew-x-6 font-black leading-[1.05] tracking-[-.045em]" style={{ color: theme.titre, textShadow: ombreTitre }}>
            {theme.lettres
                ? [...donnees.titre].map((lettre, i) => <span key={i} style={{ color: theme.lettres[i % theme.lettres.length] }}>{lettre}</span>)
                : donnees.titre}
          </TexteAjuste>
        </h1>
        <Boule role="eclat" numero={3} x={896} y={348} taille={154} angle={10} />
        <div className={`${bloc} top-[166px] pr-[290px]`}>
          <div className="relative flex h-[112px] w-[520px] -rotate-5 items-center justify-center">
            <svg className="absolute inset-0 overflow-visible" width="520" height="112" viewBox="0 0 520 112" aria-hidden="true">
              <path transform="translate(0 10)" fill="#000" opacity=".45"
                d={ETIQUETTES[etiquette]} />
              <path fill={theme.ticket} stroke={theme.contour} strokeWidth={theme.contour ? 6 : undefined}
                d={ETIQUETTES[etiquette]} />
              {etiquette === 'ticket' && (
                  <path d="M52 12V100M468 12V100" stroke={theme.encre} strokeWidth="4" strokeDasharray="4 10" strokeLinecap="round" opacity=".65" />
                )}
            </svg>
            <TexteAjuste taille={82} largeur={380} className="relative font-black leading-none tracking-[.02em] text-black">
              {donnees.sousTitre}
            </TexteAjuste>
          </div>
        </div>

        {/* 3. Date et lieu */}
        <section className={`${bloc} top-[554px] h-[104px] items-center gap-[28px]`}>
          <CalendarDays size={88} color={theme.principale} strokeWidth={1.8} />
          <div className="flex flex-col items-start gap-[8px]">
            <TexteAjuste taille={52} largeur={780} className="font-black leading-none">
              {formaterDate(donnees.dateLoto, { weekday: 'long' }).toUpperCase()}
            </TexteAjuste>
            <TexteAjuste taille={36} largeur={780} className="font-semibold leading-[1.15] tracking-[.04em]">
              {donnees.lieu.toUpperCase()}
            </TexteAjuste>
          </div>
        </section>

        {/* 4. Compte à rebours */}
        <section className={`${bloc} top-[680px]`}>
          <CompteARebours dateLimite={donnees.dateLimite} />
        </section>

        {/* 5. Jauges */}
        <section className={`${bloc} top-[954px] gap-[20px]`}>
          <Jauge titre="LOTS" Icone={Gift} couleur={theme.accent} obtenus={donnees.lots} objectif={donnees.objectifLots} />
          <Jauge titre="ENCARTS" Icone={Ticket} couleur={theme.encarts ?? theme.principale} bord={theme.encarts} obtenus={donnees.encarts} objectif={donnees.objectifEncarts} />
        </section>

        {/* 6. Mobilisation */}
        <section className={`${bloc} top-[1173px]`}>
          <div className="flex h-[72px] w-[840px] -rotate-[1.5deg] items-center justify-center rounded-[14px]"
            style={{ background: `linear-gradient(90deg, ${theme.bandeau.join(', ')})`, border: theme.contour && `5px solid ${theme.contour}`, boxShadow: theme.plat ? `8px 8px 0 ${theme.contour}` : `0 0 30px ${alpha(theme.bandeau[1], 0.4)}` }}>
            <TexteAjuste taille={43} largeur={780} className="font-black leading-none" style={{ color: theme.encre }}>
              {donnees.mobilisation}
            </TexteAjuste>
          </div>
        </section>

        {/* 7. Finalité */}
        <section className={`${bloc} top-[1284px] h-[96px] items-center gap-[26px]`}>
          <BusFront size={88} color={theme.texte} strokeWidth={1.7} />
          <div className="flex flex-col items-start">
            <TexteAjuste taille={28} largeur={680} className="font-bold leading-[1.15] tracking-[.04em]">{donnees.finaliteIntro}</TexteAjuste>
            <TexteAjuste taille={52} largeur={680} className="font-black leading-[1.1]" style={{ color: theme.principale }}>{donnees.finalite}</TexteAjuste>
            <div className="mt-[4px] h-[4px] w-full rounded-full" style={{ background: theme.eclat, boxShadow: theme.plat ? 'none' : `0 0 12px ${theme.eclat}` }} />
          </div>
        </section>

        <p className={`${bloc} top-[1396px] text-[24px] leading-[30px] font-medium opacity-75`}>
          Chiffres mis à jour le {formaterDate(donnees.majChiffres)}
        </p>
      </article>
    </ThemeContext>
  )
}
