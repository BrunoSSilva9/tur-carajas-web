interface ParadaResumo {
  nome: string
  horarioInicio: string
}

const CIDADE = 'Marabá - PA'
const noMapa = (nome: string) => `${nome}, ${CIDADE}`

/** Link do Google Maps com as paradas na ordem do roteiro. */
export function urlRotaGoogleMaps(paradas: Pick<ParadaResumo, 'nome'>[]): string {
  if (paradas.length === 1) {
    const url = new URL('https://www.google.com/maps/search/')
    url.searchParams.set('api', '1')
    url.searchParams.set('query', noMapa(paradas[0].nome))
    return url.toString()
  }
  const url = new URL('https://www.google.com/maps/dir/')
  url.searchParams.set('api', '1')
  url.searchParams.set('origin', noMapa(paradas[0].nome))
  url.searchParams.set('destination', noMapa(paradas[paradas.length - 1].nome))
  const meio = paradas.slice(1, -1)
  if (meio.length > 0) url.searchParams.set('waypoints', meio.map((p) => noMapa(p.nome)).join('|'))
  return url.toString()
}

/** Texto curto para mandar o roteiro pelo WhatsApp e afins. */
export function textoCompartilhamento(paradas: ParadaResumo[]): string {
  const linhas = paradas.map((p) => `${p.horarioInicio} · ${p.nome}`)
  return ['Meu roteiro em Marabá (Trilho Pará):', ...linhas].join('\n')
}
