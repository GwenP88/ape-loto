import { createContext, useContext } from 'react'

/* fond/carte : aplats · coins : extrémités du dégradé · texte/titre : textes
   principale, accent, eclat : couleurs vives (traits, jauges, confettis, boules)
   compte : grand décompte · ticket/bandeau : aplats vifs · encre : texte posé dessus
   halos (facultatif) : lueurs du fond, sinon principale et accent
   motif, motifCouleurs, etiquette, confettis, bordure, contour, plat (facultatifs) :
   décor, forme de l'étiquette, confettis ronds, trait des cadres, contour noir du titre, style sans lueur
   cadre, cadreTexte, cadreBord (facultatifs) : fond, texte et bordure du décompte
   encarts (facultatif) : couleur du bloc ENCARTS, sinon principale
   fanions : guirlande en haut, pour le motif « fete »
   lettres, contourTitre (facultatifs) : une couleur par lettre du titre, liseré autour
   pasRelief, reliefX (facultatifs) : décalage en px de chaque couche du relief (2 et 0 par défaut)
   relief : épaisseur du titre (du clair au foncé) */
const RELIEF = ['#CBDCE2', '#B4CAD2', '#9DB8C2', '#86A6B2', '#6F94A2']

export const THEMES = {
  neon: {
    nom: 'Néon',
    fond: '#041728', carte: '#09283D', coins: ['#06303F', '#073846'],
    texte: '#FFFFFF', titre: '#FFFFFF', relief: RELIEF,
    principale: '#00EDE4', accent: '#CEFF00', eclat: '#FFDE00',
    compte: '#FFDE00', ticket: '#CEFF00', bandeau: ['#FFDE00', '#CEFF00'], encre: '#041728',
    boules: {
      principale: ['#B5FFFB', '#00EDE4', '#00A7A8', '#02525F'],
      accent: ['#F4FFC0', '#CEFF00', '#8FBD00', '#3F5A00'],
      eclat: ['#FFF8C2', '#FFDE00', '#F0D200', '#A39100'],
    },
  },
  or: {
    nom: 'Or et nuit',
    fond: '#041433', carte: '#0A2250', coins: ['#0C2F6E', '#0D3478'],
    halos: ['#2F7BFF', '#2F7BFF'],
    texte: '#FFFFFF', titre: '#FFFFFF', relief: ['#E9DDB8', '#D8C68F', '#C7AF66', '#B09849', '#937D36'],
    principale: '#E9C455', accent: '#FFF0BF', eclat: '#FFE14D',
    compte: '#FFE14D', ticket: '#E9C455', bandeau: ['#E9C455', '#FFF0BF'], encre: '#041433',
  },
  violet: {
    nom: 'Violet festif',
    fond: '#1C0A38', carte: '#2D1455', coins: ['#43207A', '#4A1F7F'],
    texte: '#FFFFFF', titre: '#FFFFFF', relief: ['#DCD2EE', '#C6B6E2', '#B09AD6', '#9A7FCA', '#8464BD'],
    principale: '#45EBFF', accent: '#FF6FCF', eclat: '#FFE23D',
    compte: '#FFE23D', ticket: '#FF6FCF', bandeau: ['#FFE23D', '#FF8FD8'], encre: '#1C0A38',
  },
  galaxie: {
    nom: 'Galaxie', motif: 'etoiles', motifCouleurs: ['#FF9E6B', '#6F8CFF'], etiquette: 'pilule', rayon: 44, confettis: 'ronds',
    halos: ['#5A6BFF', '#B04DFF'],
    fond: '#0B0A2C', carte: '#191848', coins: ['#1C1458', '#0F2258'],
    texte: '#FFFFFF', titre: '#FFFFFF', relief: ['#CFC4FF', '#B6A6FF', '#9D88FA', '#846BEF', '#6B50DF'],
    principale: '#86D3FF', accent: '#FFB37A', eclat: '#C9B3FF',
    compte: '#FFD6A1', ticket: '#C9B3FF', bandeau: ['#86D3FF', '#C9B3FF'], encre: '#0B0A2C',
  },
  pop: {
    nom: 'Pop BD', motif: 'trame', motifCouleurs: ['#FF9EC4', '#6FD3F5'], etiquette: 'bulle', rayon: 10,
    bordure: '5px solid', contour: '#111111', plat: true, sansOrbite: true, ombre: 0,
    fond: '#FFE94A', carte: '#FFFFFF', cadre: '#FFFFFF', coins: ['#FFE94A', '#FFE94A'],
    texte: '#111111', titre: '#FF3B6B', relief: [],
    principale: '#004FBF', accent: '#E0004D', eclat: '#00AEEF',
    compte: '#E0004D', ticket: '#FFFFFF', bandeau: ['#4DD2FF', '#4DD2FF'], encre: '#111111',
  },
  retro: {
    nom: 'Rétro 80-90', motif: 'retro', motifCouleurs: ['#FF2E93', '#FFD91A', '#7B3FF2', '#00B8C4', '#FF7A3D'],
    bordure: '4px solid', rayon: 8, contour: '#2B1166', plat: true, sansOrbite: true, pasRelief: 4, reliefX: 4, ombre: 0,
    fond: '#C9F5EF', carte: '#FFFFFF', cadre: '#FFFFFF', coins: ['#C9F5EF', '#DDD3FF'],
    texte: '#2B1166', titre: '#FF2E93', relief: ['#FFFFFF', '#FFD91A', '#FFD91A', '#7B3FF2', '#2B1166'],
    principale: '#6A2BE0', accent: '#E0107A', eclat: '#FFD91A',
    compte: '#E0107A', ticket: '#FFD91A', bandeau: ['#FFD91A', '#FF8FC4'], encre: '#2B1166',
  },
  montagne: {
    nom: 'Montagne', motif: 'montagne', motifCouleurs: ['#93BEDF', '#6C9FC9', '#D9EFD8', '#BFE3C1', '#1F6B45', '#2E8757'],
    etiquette: 'ticket', ombre: 0.25, sansOrbite: true,
    fond: '#F3F9FE', carte: '#FFFFFF', cadre: '#FFFFFF', coins: ['#F3F9FE', '#F3F9FE'],
    texte: '#0D2F4D', titre: '#0D3B66', relief: ['#FFFFFF', '#F2F8FD', '#E5F0F9', '#D6E6F3', '#C6DBEC'],
    principale: '#14639C', accent: '#17804F', eclat: '#FFCB2E',
    compte: '#D62839', ticket: '#FFCB2E', bandeau: ['#FFCB2E', '#FFE27A'], encre: '#0D2F4D',
  },
  ecole: {
    nom: 'École', motif: 'ecole', motifCouleurs: ['#FF5C6C', '#FF9838', '#FFD02E', '#3CC47C', '#32A5F0', '#A06BE8'],
    rayon: 22, bordure: '4px solid', ombre: 0.2, sansOrbite: true,
    lettres: ['#F2404F', '#1E8FE0', '#22A863', '#F27A12'], contourTitre: '#FFFFFF',
    fond: '#FFFEF8', carte: '#FFFFFF', coins: ['#FFFEF8', '#FFFEF8'],
    cadre: '#1E5A46', cadreTexte: '#FFFFFF', cadreBord: '10px solid #B9783F',
    texte: '#2B2A5C', titre: '#F2404F', relief: [],
    principale: '#1677C8', accent: '#E5344A', eclat: '#FFC400',
    compte: '#FFE066', ticket: '#FFD02E', bandeau: ['#FFD02E', '#FFA8B4'], encre: '#2B2A5C',
  },
  clair: {
    nom: 'Clair', ombre: 0.2,
    motif: 'fete', motifCouleurs: ['#1E88FF', '#FFCF00', '#12B565', '#FF5A7A'], fanions: true, sansOrbite: true,
    fond: '#FAFCFF', carte: '#FFFFFF', coins: ['#EAF4FF', '#EFFBF4'],
    texte: '#0B2447', titre: '#E0202E', relief: ['#FFB3B8', '#F9A0A6', '#F08C94', '#E57982', '#D96670'], encarts: '#E0202E',
    principale: '#0062D6', accent: '#08833B', eclat: '#FFCF00',
    compte: '#0062D6', ticket: '#FFDE00', bandeau: ['#FFDE00', '#C8F000'], encre: '#0B2447',
  },
}

export const lireTheme = (cle) => (Object.hasOwn(THEMES, cle) ? THEMES[cle] : THEMES.neon)

export const ThemeContext = createContext(THEMES.neon)
export const useTheme = () => useContext(ThemeContext)

// Ajoute une transparence (0 à 1) à une couleur #RRGGBB.
export const alpha = (couleur, opacite) =>
  couleur + Math.round(opacite * 255).toString(16).padStart(2, '0')

// Bordure et lueur communes aux cadres (ombre franche pour les styles plats).
export const cadre = (theme, opacite, lueur) => ({
  border: `${theme.bordure ?? '2px solid'} ${theme.contour ?? alpha(theme.principale, opacite)}`,
  boxShadow: theme.plat
    ? `8px 8px 0 ${theme.contour}`
    : `0 0 ${lueur > 0.3 ? 26 : 20}px ${alpha(theme.principale, lueur)}${lueur > 0.3 ? `, inset 0 0 34px ${alpha(theme.principale, 0.12)}` : ''}`,
})

const melanger = (couleur, cible, part) =>
  '#' + [1, 3, 5].map((i) => {
    const v = parseInt(couleur.slice(i, i + 2), 16)
    return Math.round(v + (cible - v) * part).toString(16).padStart(2, '0')
  }).join('')

// Dégradé de volume d'une boule : reflet, teinte, ombre, bord.
export const teintesBoule = (theme, role) =>
  theme.boules?.[role] ?? [
    melanger(theme[role], 255, 0.75), theme[role], melanger(theme[role], 0, 0.2), melanger(theme[role], 0, 0.55),
  ]
