// Resuelve un path relativo a la raíz del sitio respetando el `base` de Vite.
// Ejemplo: con base = "/project/webPresentacion/", asset('/materials/x.pdf')
// devuelve "/project/webPresentacion/materials/x.pdf".
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\/+/, '')}`
}
