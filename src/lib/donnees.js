export async function chargerDonnees() {
  const reponse = await fetch(`./data/affiche.json?t=${Date.now()}`, { cache: 'no-store' })
  if (!reponse.ok) throw new Error('Données indisponibles')
  return reponse.json()
}
