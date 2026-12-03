import { GITHUB } from '../config'
import { dateValide } from './calculs'
import { chargerDonnees } from './donnees'

// Contenus fixes, absents du formulaire : jamais repris d'un ancien brouillon.
const FIXES = ['association', 'logo', 'mobilisation', 'finaliteIntro', 'finalite']
const CLE_BROUILLON = 'ape-loto:brouillon'
const CHIFFRES = ['lots', 'objectifLots', 'encarts', 'objectifEncarts']
const URL_API = `https://api.github.com/repos/${GITHUB.owner}/${GITHUB.repo}/contents/${GITHUB.path}`

export const chiffresModifies = (a, b) => CHIFFRES.some((cle) => a[cle] !== b[cle])

/* ---------- Lecture ---------- */

// La gestion lit directement le dépôt, sans attendre le redéploiement de GitHub Pages.
export async function chargerDernieresDonnees() {
  if (import.meta.env.PROD) {
    try {
      const reponse = await fetch(`${URL_API}?ref=${GITHUB.branch}`, {
        cache: 'no-store',
        headers: { Accept: 'application/vnd.github.raw+json' },
      })
      if (reponse.ok) return await reponse.json()
    } catch {
      // Repli sur la copie déployée.
    }
  }
  return chargerDonnees()
}

/* ---------- Brouillon local ---------- */

export function lireBrouillon() {
  try {
    const brouillon = JSON.parse(localStorage.getItem(CLE_BROUILLON))
    if (brouillon) FIXES.forEach((cle) => delete brouillon[cle])
    return brouillon
  } catch {
    return null
  }
}

export const ecrireBrouillon = (donnees) =>
  localStorage.setItem(CLE_BROUILLON, JSON.stringify(donnees))

export const supprimerBrouillon = () => localStorage.removeItem(CLE_BROUILLON)

/* ---------- Validation ---------- */

export function valider(donnees) {
  const erreurs = {}
  for (const cle of ['titre', 'sousTitre', 'lieu']) {
    if (!donnees[cle].trim()) erreurs[cle] = 'Ce champ est obligatoire.'
  }
  for (const cle of ['dateLoto', 'dateLimite']) {
    if (!dateValide(donnees[cle])) erreurs[cle] = 'Indiquez une date valide.'
  }
  for (const cle of ['lots', 'encarts']) {
    if (!Number.isInteger(donnees[cle]) || donnees[cle] < 0) erreurs[cle] = 'Nombre entier, 0 ou plus.'
  }
  for (const cle of ['objectifLots', 'objectifEncarts']) {
    if (!Number.isInteger(donnees[cle]) || donnees[cle] < 1) erreurs[cle] = 'Nombre entier, 1 ou plus.'
  }
  return erreurs
}

/* ---------- Publication ---------- */

const decoder = (base64) =>
  JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(base64.replace(/\s/g, '')), (c) => c.charCodeAt(0))))

function encoder(objet) {
  const octets = new TextEncoder().encode(`${JSON.stringify(objet, null, 2)}\n`)
  let binaire = ''
  for (const octet of octets) binaire += String.fromCharCode(octet)
  return btoa(binaire)
}

function verifier(reponse) {
  if (reponse.ok) return
  const messages = {
    401: 'Jeton GitHub invalide ou expiré.',
    403: "Ce jeton n'autorise pas la modification du dépôt.",
    404: "Dépôt ou fichier introuvable : vérifiez les droits du jeton.",
    409: "Une autre publication vient d'avoir lieu. Réessayez dans un instant.",
  }
  throw new Error(messages[reponse.status] ?? `GitHub a répondu une erreur (${reponse.status}).`)
}

// Le jeton vient de la saisie de l'utilisateur : il n'est ni stocké, ni présent dans le code.
export async function publier(donnees, jeton) {
  const headers = { Authorization: `Bearer ${jeton}`, Accept: 'application/vnd.github+json' }

  const lecture = await fetch(`${URL_API}?ref=${GITHUB.branch}`, { cache: 'no-store', headers })
  verifier(lecture)
  const fichier = await lecture.json()

  if (decoder(fichier.content).publieLe !== donnees.publieLe) {
    throw new Error(
      "Quelqu'un a publié une version plus récente. Cliquez sur « Revenir à la version publiée », puis refaites vos modifications.",
    )
  }

  const publiees = { ...donnees, publieLe: new Date().toISOString() }
  const ecriture = await fetch(URL_API, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: "Mise à jour de l'affiche",
      content: encoder(publiees),
      sha: fichier.sha,
      branch: GITHUB.branch,
    }),
  })
  verifier(ecriture)
  return publiees
}
