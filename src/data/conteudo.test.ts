import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import atrativos from './atrativos.json' with { type: 'json' }
import restaurantes from './restaurantes.json' with { type: 'json' }
import negocios from './negocios.json' with { type: 'json' }
import hospedagemArquivo from './hospedagem.json' with { type: 'json' }
import eventosArquivo from './eventos.json' with { type: 'json' }

interface ItemComFoto {
  id: string
  nome: string
  imagem?: string
  creditoImagem?: string
}
interface ItemRoteiro extends ItemComFoto {
  interesses?: string[]
  duracaoMin?: number
  custoEstimado?: number
  mesesDisponiveis?: number[]
  destaqueNatal?: boolean
}

const listaAtrativos = atrativos as ItemRoteiro[]
const listaRestaurantes = restaurantes as ItemRoteiro[]
const todosComFoto: ItemComFoto[] = [
  ...listaAtrativos,
  ...listaRestaurantes,
  ...(negocios as ItemComFoto[]),
  ...(hospedagemArquivo.hospedagem as ItemComFoto[]),
  ...(eventosArquivo.eventos as ItemComFoto[]),
]
const comFoto = todosComFoto.filter((item) => item.imagem)

test('toda imagem local existe em public/', () => {
  const faltando = comFoto.filter((item) => !existsSync(`public${item.imagem}`)).map((i) => i.imagem)
  assert.deepEqual(faltando, [])
})

test('toda foto tem creditoImagem', () => {
  const semCredito = comFoto.filter((item) => !item.creditoImagem?.startsWith('Foto: ')).map((i) => i.id)
  assert.deepEqual(semCredito, [])
})

test('nenhuma imagem externa', () => {
  const externas = comFoto.filter((item) => item.imagem!.startsWith('http')).map((i) => i.id)
  assert.deepEqual(externas, [])
})

test('nenhum resquício de Canaã nos dados', () => {
  const tudo = JSON.stringify([atrativos, restaurantes, negocios, hospedagemArquivo, eventosArquivo])
  assert.doesNotMatch(tudo, /Canaã|Canaa/i)
})

test('atrativos e restaurantes têm dados de roteiro', () => {
  const incompletos = [...listaAtrativos, ...listaRestaurantes]
    .filter(
      (item) =>
        !item.interesses?.length ||
        !(typeof item.duracaoMin === 'number' && item.duracaoMin > 0) ||
        !(typeof item.custoEstimado === 'number' && item.custoEstimado >= 0),
    )
    .map((i) => i.id)
  assert.deepEqual(incompletos, [])
})

test('há ao menos 3 itens com destaqueNatal', () => {
  assert.ok(listaAtrativos.filter((item) => item.destaqueNatal).length >= 3)
})

test('Praia do Tucunaré é sazonal maio–outubro', () => {
  const tucunare = listaAtrativos.find((item) => /Tucunaré/.test(item.nome))
  assert.ok(tucunare, 'Praia do Tucunaré não encontrada')
  assert.deepEqual(tucunare.mesesDisponiveis, [5, 6, 7, 8, 9, 10])
})
