// Décors de fond propres à certains thèmes (clé « motif » dans themes.js).

function Crayon({ x, y, angle, couleur }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M-20 0H20V250H-20Z" fill={couleur} />
      <path d="M-7 0H7V250H-7Z" fill="#FFFFFF" opacity=".28" />
      <path d="M-20 0L0 -48L20 0Z" fill="#FFE2BD" />
      <path d="M-8 -29L0 -48L8 -29Z" fill={couleur} />
    </g>
  )
}

const ETOILES_ECOLE = [
  [1034, 262, 20], [972, 228, 12], [34, 590, 16], [1048, 622, 16], [26, 770, 13], [28, 1030, 15], [830, 182, 14],
]

// École : page de cahier à carreaux, avion en papier, pomme, règle et crayons de couleur.
function Ecole({ theme }) {
  const couleurs = theme.motifCouleurs
  const etoile = 'M0 -10L2.9 -3.6L9.5 -3.1L4.6 1.4L6 8.1L0 4.6L-6 8.1L-4.6 1.4L-9.5 -3.1L-2.9 -3.6Z'
  const fines = Array.from({ length: 80 }, (_, i) => `M0 ${i * 18 + 9}H1080`).join('')
  const epaisses = Array.from({ length: 20 }, (_, i) => `M0 ${i * 72 + 9}H1080`).join('')
  const colonnes = Array.from({ length: 15 }, (_, i) => `M${i * 72 + 50} 0V1440`).join('')
  return (
    <>
      <path d={fines} stroke="#8FB8E8" strokeWidth="1" opacity=".38" />
      <path d={epaisses + colonnes} stroke="#7C86D8" strokeWidth="1.5" opacity=".34" />
      <path d="M50 0V1440" stroke="#F0506A" strokeWidth="4" opacity=".75" />

      <path d="M-10 186C40 214 96 196 84 168S30 150 56 128" fill="none" stroke={couleurs[4]} strokeWidth="4" strokeDasharray="4 12" strokeLinecap="round" />
      <g transform="translate(88 78) rotate(-8)" strokeLinejoin="round" stroke="#1F5FA8" strokeWidth="3">
        <path d="M66 -50L-66 -4L-22 14Z" fill="#FFFFFF" />
        <path d="M66 -50L-22 14L-18 52L2 24Z" fill="#BFDDF7" />
        <path d="M66 -50L2 24L34 40Z" fill="#FFFFFF" />
      </g>

      <g transform="translate(78 252)">
        <path d="M0 -24C-34 -44 -54 -10 -40 20C-30 42 -12 42 0 34C12 42 30 42 40 20C54 -10 34 -44 0 -24Z" fill={couleurs[0]} />
        <path d="M-26 -14C-34 -6 -34 8 -30 16" fill="none" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity=".6" />
        <path d="M0 -24C0 -38 4 -46 10 -52" fill="none" stroke="#6B4A32" strokeWidth="6" strokeLinecap="round" />
        <path d="M6 -38C18 -56 36 -54 42 -48C34 -34 18 -32 6 -38Z" fill={couleurs[3]} />
      </g>

      <g fontFamily="Montserrat, sans-serif" fontWeight="800" opacity=".8">
        <text x="690" y="206" fontSize="40" fill={couleurs[5]} transform="rotate(-8 690 206)">1+2=3</text>
        <text x="958" y="548" fontSize="34" fill={couleurs[4]} transform="rotate(8 958 548)">ABC</text>
      </g>

      <g>
        <path d="M1034 690H1084V1120H1034Z" fill={couleurs[2]} stroke="#D9A400" strokeWidth="2" />
        {Array.from({ length: 42 }, (_, i) => (
          <path key={i} d={`M1034 ${700 + i * 10}h${i % 5 ? 11 : 22}`} stroke="#7A5A00" strokeWidth="2" />
        ))}
      </g>

      {ETOILES_ECOLE.map(([x, y, r], i) => (
        <path key={x + y} d={etoile} fill={couleurs[i % couleurs.length]} stroke={couleurs[i % couleurs.length]}
          strokeWidth="3" strokeLinejoin="round" transform={`translate(${x} ${y}) rotate(${i * 17}) scale(${r / 10})`} />
      ))}
      <Crayon x={24} y={1250} angle={-6} couleur={couleurs[0]} />
      <Crayon x={66} y={1290} angle={4} couleur={couleurs[4]} />
      <Crayon x={106} y={1370} angle={9} couleur={couleurs[2]} />
      <Crayon x={1056} y={1250} angle={6} couleur={couleurs[3]} />
      <Crayon x={1014} y={1290} angle={-4} couleur={couleurs[1]} />
      <Crayon x={974} y={1385} angle={-9} couleur={couleurs[5]} />
    </>
  )
}

const VAGUE = 'M0 0q14 -24 28 0t28 0t28 0t28 0'
const ZIGZAG = 'M0 0l18 -24l18 24l18 -24l18 24l18 -24l18 24'

// x, y, rotation, indice de couleur
const VAGUES_80 = [[10, 214, -24, 2], [946, 218, 16, 2], [690, 196, -10, 3], [30, 1010, 90, 2]]
const ZIGZAGS_80 = [[8, 300, -14, 1], [870, 536, 8, 4], [1050, 900, 90, 1], [18, 690, 90, 4]]
const TRIANGLES_80 = [[96, 60, 12, 0], [836, 168, -18, 4], [1040, 300, 30, 3], [38, 590, -12, 3], [1054, 1130, 20, 2], [24, 1170, 10, 0]]
const RONDS_80 = [[38, 128, 2], [1044, 588, 1], [30, 900, 1], [1050, 800, 3]]

// Cube à facettes en perspective.
function Cube({ couleurs }) {
  const cases = [0, 1, 2].flatMap((l) => [0, 1, 2].map((c) => [l, c]))
  const face = (matrice, decalage) => (
    <g transform={matrice}>
      <rect width="90" height="90" fill="#1A1033" />
      {cases.map(([l, c]) => (
        <rect key={`${l}-${c}`} x={c * 30 + 3} y={l * 30 + 3} width="24" height="24" rx="4" fill={couleurs[(l * 2 + c * 3 + decalage) % couleurs.length]} />
      ))}
    </g>
  )
  return (
    <>
      {face('matrix(.6 .3 0 .72 0 0)', 0)}
      {face('matrix(.6 -.3 0 .72 54 27)', 2)}
      {face('matrix(.6 -.3 .6 .3 0 0)', 4)}
    </>
  )
}

function Cassette({ couleurs, contour }) {
  return (
    <>
      <rect width="118" height="76" rx="9" fill={couleurs[2]} stroke={contour} strokeWidth="4" />
      <rect x="11" y="10" width="96" height="42" rx="5" fill="#FFFFFF" />
      <path d="M11 16H107" stroke={couleurs[0]} strokeWidth="6" />
      <rect x="24" y="24" width="70" height="22" rx="11" fill={contour} />
      <circle cx="37" cy="35" r="8" fill="#FFFFFF" /><circle cx="81" cy="35" r="8" fill="#FFFFFF" />
      <circle cx="37" cy="35" r="3" fill={contour} /><circle cx="81" cy="35" r="3" fill={contour} />
      <path d="M24 76L32 58H86L94 76Z" fill={couleurs[1]} stroke={contour} strokeWidth="3" />
    </>
  )
}

// Rétro 80-90 : formes géométriques colorées, cube et cassette audio.
function Retro({ theme }) {
  const couleurs = theme.motifCouleurs
  const points = Array.from({ length: 48 }, (_, i) => [(i % 8) * 22, Math.floor(i / 8) * 22])
  return (
    <>
      <circle cx="560" cy="350" r="178" fill="#FFFFFF" opacity=".6" />
      {[[830, 238], [40, 420]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill={theme.contour} opacity=".5">
          {points.map(([px, py]) => <circle key={`${px}-${py}`} cx={px} cy={py} r="4" />)}
        </g>
      ))}
      {VAGUES_80.map(([x, y, a, c]) => (
        <path key={`${x}-${y}`} d={VAGUE} transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={couleurs[c]} strokeWidth="9" strokeLinecap="round" />
      ))}
      {ZIGZAGS_80.map(([x, y, a, c]) => (
        <path key={`${x}-${y}`} d={ZIGZAG} transform={`translate(${x} ${y}) rotate(${a})`} fill="none" stroke={couleurs[c]} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {TRIANGLES_80.map(([x, y, a, c]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path d="M7 -15L31 29H-17Z" fill={theme.contour} />
          <path d="M0 -22L24 22H-24Z" fill={couleurs[c]} stroke={theme.contour} strokeWidth="3" strokeLinejoin="round" />
        </g>
      ))}
      {RONDS_80.map(([x, y, c]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="17" fill="none" stroke={couleurs[c]} strokeWidth="9" />
      ))}
      <g transform="translate(14 1316)"><Cube couleurs={couleurs} /></g>
      <g transform="translate(962 1346) rotate(-8) scale(.92)"><Cassette couleurs={couleurs} contour={theme.contour} /></g>
    </>
  )
}

function Etoiles({ theme }) {
  // Répartition pseudo-aléatoire fixe : identique à l'écran et à l'export.
  const etoiles = Array.from({ length: 130 }, (_, i) => [(i * 397 + 61) % 1080, (i * 613 + 37) % 1440, 1 + (i % 4) * 0.7])
    // Le ciel reste dégagé derrière les textes.
    .filter(([x, y]) => x < 85 || x > 1000 || (y > 150 && y < 540))
  return (
    <>
      <ellipse cx="540" cy="400" rx="760" ry="260" fill="url(#haloV)" transform="rotate(-24 540 400)" />
      <ellipse cx="620" cy="1180" rx="760" ry="280" fill="url(#haloT)" transform="rotate(-20 620 1180)" />
      {etoiles.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={0.3 + r / 5} />)}
      <defs>
        {theme.motifCouleurs.map((couleur, i) => (
          <radialGradient id={`planete${i}`} key={couleur} cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor={couleur} />
            <stop offset="1" stopColor={theme.fond} />
          </radialGradient>
        ))}
      </defs>
      <circle cx="20" cy="50" r="120" fill="url(#planete0)" />
      <circle cx="1070" cy="1430" r="100" fill="url(#planete1)" />
      <ellipse cx="1070" cy="1430" rx="155" ry="24" fill="none" stroke={theme.eclat} strokeWidth="5" opacity=".6" transform="rotate(-24 1070 1430)" />
    </>
  )
}

function Sapin({ x, y, h, couleur }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${h / 100})`}>
      <path d="M-5 -14H5V0H-5Z" fill="#6B4A32" />
      <path d="M0 -100L22 -62H12L30 -36H17L38 -10H-38L-17 -36H-30L-12 -62H-22Z" fill={couleur} />
      <path d="M0 -100L22 -62L8 -68L0 -60L-9 -69L-22 -62Z" fill="#FFFFFF" />
    </g>
  )
}

// Sommets : x, y du pic, demi-largeur
const SOMMETS_LOIN = [[60, 270, 300], [390, 200, 330], [730, 190, 330], [1010, 200, 340]]
const SOMMETS_PRES = [[-20, 380, 260], [200, 360, 240], [560, 400, 260], [880, 380, 260], [1080, 330, 260]]

function Pic({ x, y, l, couleur, ombre }) {
  const base = y + l * 1.15
  const neige = l * 0.3
  const pas = neige * 0.87 // largeur du pic à la limite de la neige
  return (
    <>
      <path d={`M${x} ${y}L${x + l} ${base}H${x - l}Z`} fill={couleur} />
      <path d={`M${x} ${y}L${x + l} ${base}H${x + l * 0.15}L${x - l * 0.06} ${y + l * 0.5}Z`} fill={ombre} opacity=".5" />
      <path fill="#FFFFFF"
        d={`M${x} ${y}L${x + pas} ${y + neige}L${x + pas * 0.5} ${y + neige * 0.8}L${x + pas * 0.1} ${y + neige * 1.2}L${x - pas * 0.4} ${y + neige * 0.82}L${x - pas} ${y + neige}Z`} />
    </>
  )
}

function Montagne({ theme }) {
  const [loin, pres, pre, prairie, sapin, sapinClair] = theme.motifCouleurs
  return (
    <>
      <defs>
        <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9FD3F7" />
          <stop offset=".35" stopColor="#E3F3FE" />
        </linearGradient>
        <linearGradient id="brume" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.fond} stopOpacity="0" />
          <stop offset=".9" stopColor={theme.fond} />
        </linearGradient>
      </defs>
      <rect width="1080" height="1440" fill="url(#ciel)" />
      <circle cx="30" cy="70" r="210" fill="#FFFFFF" opacity=".35" />
      <circle cx="30" cy="70" r="92" fill={theme.eclat} />
      {SOMMETS_LOIN.map(([x, y, l]) => <Pic key={x} x={x} y={y} l={l} couleur={loin} ombre={pres} />)}
      {SOMMETS_PRES.map(([x, y, l]) => <Pic key={x} x={x} y={y} l={l} couleur={pres} ombre="#4A80AE" />)}
      <rect y="420" width="1080" height="150" fill="url(#brume)" />
      <rect y="569" width="1080" height="871" fill={theme.fond} />
      <path d="M0 1150C200 1080 380 1170 560 1130S900 1080 1080 1140V1440H0Z" fill={pre} />
      <path d="M0 1260C220 1200 420 1290 640 1250S940 1210 1080 1240V1440H0Z" fill={prairie} />
      <Sapin x={20} y={1260} h={150} couleur={sapin} />
      <Sapin x={78} y={1325} h={130} couleur={sapinClair} />
      <Sapin x={18} y={1425} h={200} couleur={sapin} />
      <Sapin x={1062} y={1250} h={150} couleur={sapin} />
      <Sapin x={1006} y={1325} h={130} couleur={sapinClair} />
      <Sapin x={1058} y={1425} h={200} couleur={sapin} />
    </>
  )
}

function Trame({ theme }) {
  // Points de trame façon bande dessinée, de plus en plus petits en s'éloignant du coin.
  const points = []
  for (let l = 0; l < 17; l++) {
    for (let c = 0; c < 17; c++) {
      const x = c * 30 + (l % 2) * 15
      const y = l * 28
      const rayon = 14 - Math.hypot(x, y) / 34
      if (rayon > 1) points.push([x, y, rayon])
    }
  }
  const coins = ['scale(.8)', 'translate(1080 0) scale(-.8 .8)', 'translate(0 1440) scale(.5 -.5)', 'translate(1080 1440) scale(-.5 -.5)']
  return coins.map((transform, i) => (
    <g key={transform} transform={transform} fill={theme.motifCouleurs[i % 2 ? 1 : 0]}>
      {points.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}
    </g>
  ))
}

// x, y, rayon, inclinaison, indice de couleur
const BALLONS = [
  [118, 108, 42, 12, 2], [48, 92, 54, -8, 0], [22, 222, 40, -14, 1],
  [1046, 262, 40, 12, 3], [1058, 590, 34, 10, 0], [20, 590, 32, -10, 3],
  [30, 1180, 46, -8, 1], [92, 1262, 38, 10, 2], [28, 1318, 42, -6, 3],
  [1052, 1184, 44, 8, 0], [994, 1268, 36, -10, 3], [1050, 1322, 46, 8, 2],
]

function Ballon({ x, y, r, angle, couleur }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 ${r * 1.3}q${r * 0.3} ${r * 0.6} 0 ${r * 1.1}t0 ${r}`} fill="none" stroke={couleur} strokeWidth="2.5" opacity=".55" />
      <path d={`M${-r * 0.16} ${r * 1.36}L0 ${r * 1.12}L${r * 0.16} ${r * 1.36}Z`} fill={couleur} />
      <ellipse rx={r} ry={r * 1.2} fill={couleur} />
      <ellipse rx={r} ry={r * 1.2} fill="url(#volumeBallon)" />
      <ellipse cx={-r * 0.36} cy={-r * 0.55} rx={r * 0.18} ry={r * 0.34} fill="#FFFFFF" opacity=".65" transform={`rotate(24 ${-r * 0.36} ${-r * 0.55})`} />
    </g>
  )
}

function Confettis({ couleurs }) {
  // Pluie dense en haut et sur les bords, dégagée derrière les textes.
  return Array.from({ length: 330 }, (_, i) => [(i * 283 + 47) % 1080, (i * 467 + 23) % 1440, i])
    .filter(([x, y]) => x < 56 || x > 1024 || (y > 155 && y < 535) || (y < 26 && x > 320))
    .map(([x, y, i]) => {
      const couleur = couleurs[i % couleurs.length]
      return i % 3 === 0
        ? <circle key={i} cx={x} cy={y} r={4 + (i % 4)} fill={couleur} />
        : <rect key={i} x={x} y={y} width="8" height={14 + (i % 3) * 5} rx="2" fill={couleur} transform={`rotate(${(i * 47) % 180} ${x + 4} ${y + 8})`} />
    })
}

// Fête : confettis et ballons, avec une guirlande de fanions en option.
function Fete({ theme }) {
  const couleurs = theme.motifCouleurs
  return (
    <>
      <defs>
        <radialGradient id="volumeBallon" cx=".36" cy=".28" r=".85">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity=".4" />
          <stop offset=".45" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity=".24" />
        </radialGradient>
      </defs>
      <Confettis couleurs={couleurs} />
      {theme.fanions && (
        <g>
          <path d="M-10 4Q540 34 1090 4" fill="none" stroke={theme.texte} strokeWidth="2.5" opacity=".5" />
          {Array.from({ length: 22 }, (_, i) => {
            const x = i * 50 + 2
            const y = 4 + 15 * Math.sin((x / 1080) * Math.PI)
            return <path key={x} d={`M${x} ${y}h38l-19 34Z`} fill={couleurs[i % couleurs.length]} />
          })}
        </g>
      )}
      {BALLONS.map(([x, y, r, angle, c]) => (
        <Ballon key={`${x}-${y}`} x={x} y={theme.fanions && y < 130 ? y + 30 : y} r={r} angle={angle} couleur={couleurs[c]} />
      ))}
    </>
  )
}

export const MOTIFS = { fete: Fete, retro: Retro, ecole: Ecole, etoiles: Etoiles, montagne: Montagne, trame: Trame }

// Formes de l'étiquette du sous-titre, dessinées dans un cadre de 520 × 112.
export const ETIQUETTES = {
  ticket: 'M14 0H506a14 14 0 0 0 14 14V38a18 18 0 0 0 0 36V98a14 14 0 0 0-14 14H14A14 14 0 0 0 0 98V74a18 18 0 0 0 0-36V14A14 14 0 0 0 14 0Z',
  pilule: 'M56 0H464a56 56 0 0 1 0 112H56A56 56 0 0 1 56 0Z',
  bulle: 'M24 0H496a24 24 0 0 1 24 24V88a24 24 0 0 1-24 24H474L486 152L420 112H24A24 24 0 0 1 0 88V24A24 24 0 0 1 24 0Z',
}
