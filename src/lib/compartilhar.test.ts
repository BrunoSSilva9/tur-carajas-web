import { test } from 'node:test'
import assert from 'node:assert/strict'
import { textoCompartilhamento, urlRotaGoogleMaps } from './compartilhar.ts'

const paradas = [
  { nome: 'Museu Municipal Francisco Coelho', horarioInicio: '09:00' },
  { nome: 'Praça Duque de Caxias', horarioInicio: '10:30' },
  { nome: 'Orla Sebastião Miranda Filho', horarioInicio: '12:00' },
]

test('urlRotaGoogleMaps: origem, destino e paradas intermediárias em Marabá', () => {
  const url = new URL(urlRotaGoogleMaps(paradas))
  assert.equal(url.origin + url.pathname, 'https://www.google.com/maps/dir/')
  assert.equal(url.searchParams.get('api'), '1')
  assert.equal(url.searchParams.get('origin'), 'Museu Municipal Francisco Coelho, Marabá - PA')
  assert.equal(url.searchParams.get('destination'), 'Orla Sebastião Miranda Filho, Marabá - PA')
  assert.equal(url.searchParams.get('waypoints'), 'Praça Duque de Caxias, Marabá - PA')
})

test('urlRotaGoogleMaps: com uma parada só, abre a busca do lugar', () => {
  const url = new URL(urlRotaGoogleMaps(paradas.slice(0, 1)))
  assert.equal(url.origin + url.pathname, 'https://www.google.com/maps/search/')
  assert.equal(url.searchParams.get('query'), 'Museu Municipal Francisco Coelho, Marabá - PA')
})

test('textoCompartilhamento lista as paradas com horário', () => {
  const texto = textoCompartilhamento(paradas)
  assert.match(texto, /Meu roteiro em Marabá/)
  assert.match(texto, /09:00 · Museu Municipal Francisco Coelho/)
  assert.match(texto, /12:00 · Orla Sebastião Miranda Filho/)
})
