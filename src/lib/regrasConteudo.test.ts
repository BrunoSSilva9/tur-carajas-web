import { test } from 'node:test'
import assert from 'node:assert/strict'
import { disponivelNoMes, precoAPartirDe } from './regrasConteudo.ts'

const TUCUNARE = [5, 6, 7, 8, 9, 10]

test('disponivelNoMes: sem mesesDisponiveis está sempre disponível', () => {
  assert.equal(disponivelNoMes({}, 12), true)
})

test('disponivelNoMes: Tucunaré (5–10) indisponível em dezembro', () => {
  assert.equal(disponivelNoMes({ mesesDisponiveis: TUCUNARE }, 12), false)
})

test('disponivelNoMes: Tucunaré disponível em julho', () => {
  assert.equal(disponivelNoMes({ mesesDisponiveis: TUCUNARE }, 7), true)
})

test('precoAPartirDe: sem quartos retorna null', () => {
  assert.equal(precoAPartirDe(undefined), null)
  assert.equal(precoAPartirDe([]), null)
})

test('precoAPartirDe: retorna o menor precoNoite', () => {
  assert.equal(
    precoAPartirDe([
      { id: 'a', nome: 'A', capacidade: '2', precoNoite: 220 },
      { id: 'b', nome: 'B', capacidade: '2', precoNoite: 180 },
    ]),
    180,
  )
})
