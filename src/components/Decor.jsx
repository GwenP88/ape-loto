import { MOTIFS } from './Motifs'
import { teintesBoule, useTheme } from '../lib/themes'

const T = 'principale'
const V = 'accent'
const J = 'eclat'

// x, y, largeur, hauteur, rotation, couleur
const CONFETTIS = [
  [34, 205, 10, 26, 28, V], [112, 168, 12, 12, 40, J], [182, 222, 8, 20, -35, T],
  [52, 316, 8, 18, 62, J], [30, 470, 12, 12, 20, T], [128, 506, 9, 24, -30, V],
  [66, 560, 9, 9, 45, J], [38, 598, 8, 20, 35, T], [72, 640, 9, 9, 15, V],
  [1030, 300, 10, 26, -25, T], [800, 168, 9, 22, 48, J], [702, 190, 10, 10, 30, T],
  [1048, 420, 10, 10, 35, V], [1020, 540, 9, 24, 30, J], [934, 520, 11, 11, 50, T],
  [1046, 606, 8, 18, -42, V], [1006, 628, 9, 9, 12, J], [760, 215, 8, 18, 24, V],
  [20, 1120, 8, 20, 22, V], [1050, 1112, 9, 22, -32, T], [40, 1285, 10, 24, -28, J],
  [100, 1360, 10, 10, 35, T], [1036, 1290, 9, 22, 34, V], [968, 1372, 10, 10, 20, J],
]

// Fond, halos, traits diagonaux et confettis.
export function Fond() {
  const theme = useTheme()
  const Motif = MOTIFS[theme.motif]
  return (
    <svg className="absolute inset-0" width="1080" height="1440" viewBox="0 0 1080 1440" aria-hidden="true">
      <defs>
        <linearGradient id="fond" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={theme.coins[0]} />
          <stop offset=".34" stopColor={theme.fond} />
          <stop offset=".7" stopColor={theme.fond} />
          <stop offset="1" stopColor={theme.coins[1]} />
        </linearGradient>
        {[['T', theme.halos?.[0] ?? theme[T]], ['V', theme.halos?.[1] ?? theme[V]]].map(([id, couleur]) => (
          <radialGradient id={`halo${id}`} key={id}>
            <stop offset="0" stopColor={couleur} stopOpacity=".3" />
            <stop offset=".5" stopColor={couleur} stopOpacity=".09" />
            <stop offset="1" stopColor={couleur} stopOpacity="0" />
          </radialGradient>
        ))}
        {[['T', theme[T]], ['V', theme[V]], ['J', theme[J]]].map(([id, couleur]) => (
          <linearGradient id={`trait${id}`} key={id} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={couleur} stopOpacity="0" />
            <stop offset=".5" stopColor={couleur} stopOpacity=".95" />
            <stop offset="1" stopColor={couleur} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      <rect width="1080" height="1440" fill="url(#fond)" />
      {Motif ? <Motif theme={theme} /> : (
        <>
          <circle cx="0" cy="60" r="430" fill="url(#haloT)" />
          <circle cx="1080" cy="150" r="380" fill="url(#haloV)" />
          <circle cx="1080" cy="1440" r="440" fill="url(#haloT)" />
          <circle cx="0" cy="1440" r="330" fill="url(#haloV)" opacity=".7" />
          <ellipse cx="540" cy="350" rx="560" ry="300" fill="url(#haloT)" opacity=".8" />

          {[
            [-40, 290, 180, 70, 'T', 4], [-40, 340, 130, 170, 'V', 2],
            [940, 70, 1080, -70, 'V', 3], [930, 480, 1130, 280, 'T', 4],
            [980, 500, 1120, 360, 'J', 2], [-60, 1380, 110, 1210, 'T', 3],
            [-30, 1470, 150, 1290, 'J', 2], [940, 1470, 1120, 1290, 'T', 4],
            [1000, 1290, 1130, 1160, 'V', 2],
          ].map(([x1, y1, x2, y2, id, epaisseur]) => (
            <g key={`${x1}-${y1}`} stroke={`url(#trait${id})`} strokeLinecap="round">
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={epaisseur * 4} opacity=".16" />
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={epaisseur} />
            </g>
          ))}
        </>
      )}

      {!['fete', 'ecole', 'retro'].includes(theme.motif) && CONFETTIS.map(([x, y, l, h, angle, couleur]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={l} height={theme.confettis === 'ronds' ? l : h} rx={theme.confettis === 'ronds' ? 20 : 2} fill={theme[couleur]}
          transform={`rotate(${angle} ${x + l / 2} ${y + h / 2})`} />
      ))}
    </svg>
  )
}

export function Orbite() {
  const theme = useTheme()
  const arc = { cx: 540, cy: 363, rx: 505, ry: 138, fill: 'none', stroke: 'url(#orbite)', transform: 'rotate(-9 540 363)' }
  return (
    <svg className="absolute inset-0" width="1080" height="1440" viewBox="0 0 1080 1440" aria-hidden="true">
      <defs>
        <linearGradient id="orbite">
          <stop offset="0" stopColor={theme[T]} />
          <stop offset=".5" stopColor={theme[T]} stopOpacity=".35" />
          <stop offset="1" stopColor={theme[T]} />
        </linearGradient>
      </defs>
      <ellipse {...arc} strokeWidth="18" opacity=".1" />
      <ellipse {...arc} strokeWidth="9" opacity=".22" />
      <ellipse {...arc} strokeWidth="3" />
    </svg>
  )
}

export function Boule({ role, numero, x, y, taille, angle = 0 }) {
  const theme = useTheme()
  const [clair, base, moyen, sombre] = teintesBoule(theme, role)
  const id = `boule-${role}`
  return (
    <svg className="absolute" style={{ left: x - taille * 0.3, top: y - taille * 0.3 }}
      width={taille * 1.6} height={taille * 1.6} viewBox="-80 -80 160 160" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset=".55" stopColor={base} stopOpacity=".42" />
          <stop offset="1" stopColor={base} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-corps`} cx=".36" cy=".28" r=".78">
          <stop offset="0" stopColor={clair} />
          <stop offset=".3" stopColor={base} />
          <stop offset=".72" stopColor={moyen} />
          <stop offset="1" stopColor={sombre} />
        </radialGradient>
        <radialGradient id={`${id}-disque`} cx=".4" cy=".3" r=".8">
          <stop offset=".45" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#B9CBD3" />
        </radialGradient>
        <linearGradient id={`${id}-reflet`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".95" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>
      {!theme.plat && <circle r="78" fill={`url(#${id}-halo)`} />}
      <circle r="50" fill={`url(#${id}-corps)`} stroke={theme.contour} strokeWidth={theme.contour ? 4 : undefined} />
      <path d="M-37 27 A46 46 0 0 0 40 22" fill="none" stroke={clair} strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round" />
      <g transform={`rotate(${angle})`}>
        <ellipse cx="1" cy="3" rx="27" ry="26" fill={`url(#${id}-disque)`} />
        <text x="1" y="14.5" textAnchor="middle" fontSize="32" fontWeight="900" fill="#041728" fontFamily="Montserrat, sans-serif">{numero}</text>
      </g>
      <ellipse cx="-14" cy="-33" rx="23" ry="11" fill={`url(#${id}-reflet)`} transform="rotate(-24 -14 -33)" />
      <circle cx="-34" cy="-14" r="3.5" fill="#FFFFFF" opacity=".8" />
    </svg>
  )
}

export function LogoTemporaire() {
  const theme = useTheme()
  return (
    <svg width="112" height="112" viewBox="0 0 112 112" role="img" aria-label="Logo APE">
      <circle cx="56" cy="56" r="53" fill={theme.carte} stroke={theme[T]} strokeWidth="4" />
      <path d="M20 76 Q56 104 92 76" fill="none" stroke={theme[V]} strokeWidth="6" strokeLinecap="round" />
      <circle cx="56" cy="23" r="6" fill={theme[J]} />
      <text x="56" y="69" textAnchor="middle" fontSize="36" fontWeight="900" fill={theme.texte} fontFamily="Montserrat, sans-serif">APE</text>
    </svg>
  )
}
