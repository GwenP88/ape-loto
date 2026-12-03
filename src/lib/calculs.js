const JOUR = 86_400_000

// Date du jour à Paris, au format AAAA-MM-JJ.
export const aujourdhui = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date())

export function dateValide(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false
  const date = new Date(`${iso}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso)
}

// Nombre de jours calendaires restants (négatif si l'échéance est passée).
export const joursRestants = (limite, jour) =>
  Math.round((Date.parse(`${limite}T00:00:00Z`) - Date.parse(`${jour}T00:00:00Z`)) / JOUR)

// Arrondi inférieur : 100 % n'apparaît que lorsque l'objectif est réellement atteint.
export const pourcentage = (obtenus, objectif) =>
  objectif > 0 ? Math.floor((obtenus * 100) / objectif) : 0

export function formaterDate(iso, options = {}) {
  if (!dateValide(iso)) return ''
  return new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric', ...options,
  }).format(new Date(`${iso}T00:00:00Z`)).replace(/^((?:[a-zé]+ )?)1 /i, '$11er ')
}
