import { toBlob } from 'html-to-image'
import { aujourdhui } from './calculs'

const OPTIONS = { width: 1080, height: 1440, pixelRatio: 1, backgroundColor: '#041728' }

export async function exporterAffiche(noeud, annee) {
  await document.fonts.ready
  await Promise.all([...noeud.querySelectorAll('img')].map((image) => image.decode()))

  // Safari peut omettre images et polices au premier rendu : le second est toujours complet.
  await toBlob(noeud, OPTIONS)
  const blob = await toBlob(noeud, OPTIONS)
  if (!blob) throw new Error("L'image n'a pas pu être générée.")

  const url = URL.createObjectURL(blob)
  const lien = document.createElement('a')
  lien.href = url
  lien.download = `loto-ape-${annee}-${aujourdhui()}.png`
  lien.click()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
