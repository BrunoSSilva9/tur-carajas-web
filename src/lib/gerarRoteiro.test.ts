import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gerarRoteiro } from './gerarRoteiro.ts'
import type { ConteudoBase, InteresseViagem, RespostaQuestionario } from '../types/index.ts'

// Fixtures inventados SÓ para o teste
function item(id: string, interesses: InteresseViagem[], custo: number, extra: Partial<ConteudoBase> = {}): ConteudoBase {
  return {
    id,
    nome: id,
    categoria: 'cultura',
    descricaoCurta: '',
    localizacao: { bairro: 'Teste' },
    imagem: '',
    interesses,
    duracaoMin: 60,
    custoEstimado: custo,
    ...extra,
  }
}

const atrativos: ConteudoBase[] = [
  item('a-historia', ['historia-ferrovia'], 0, { nota: 4 }),
  item('a-orla', ['orla-por-do-sol'], 0, { nota: 5 }),
  item('a-natal', ['natal-eventos'], 0),
  item('a-artesanato', ['artesanato-cultura'], 10),
  item('a-foto', ['fotografia'], 0),
  item('a-barco-caro', ['passeios-de-barco'], 50),
  item('a-praia-sazonal', ['praias-de-rio'], 15, { mesesDisponiveis: [5, 6, 7, 8, 9, 10] }),
  item('a-museu', ['historia-ferrovia', 'artesanato-cultura'], 0, { nota: 3 }),
]
const restaurantes: ConteudoBase[] = [
  item('r-peixe', ['gastronomia-regional'], 60, { categoria: 'gastronomia', nota: 4 }),
  item('r-caseiro', ['gastronomia-regional'], 40, { categoria: 'gastronomia', nota: 5 }),
  item('r-sushi', ['orla-por-do-sol'], 80, { categoria: 'gastronomia' }),
]
const HOJE = new Date(2026, 11, 8) // 08/12/2026

function resposta(parcial: Partial<RespostaQuestionario>): RespostaQuestionario {
  return {
    duracao: '2-3h',
    orcamento: 'alto',
    companhia: 'casal',
    interesses: ['orla-por-do-sol'],
    transporte: 'carro-proprio',
    nivelCaminhada: 'leve',
    ...parcial,
  }
}
const idsRestaurantes = new Set(restaurantes.map((r) => r.id))

test('2-3h gera exatamente 2 paradas e nenhum restaurante', () => {
  const r = gerarRoteiro(resposta({ duracao: '2-3h' }), atrativos, restaurantes, HOJE)
  assert.equal(r.paradas.length, 2)
  assert.equal(r.paradas.filter((p) => idsRestaurantes.has(p.id)).length, 0)
})

test('dia-inteiro gera 5 paradas com exatamente 1 restaurante', () => {
  const r = gerarRoteiro(resposta({ duracao: 'dia-inteiro' }), atrativos, restaurantes, HOJE)
  assert.equal(r.paradas.length, 5)
  assert.equal(r.paradas.filter((p) => idsRestaurantes.has(p.id)).length, 1)
})

test('a primeira parada casa com algum interesse escolhido', () => {
  const r = gerarRoteiro(resposta({ interesses: ['natal-eventos'] }), atrativos, restaurantes, HOJE)
  assert.equal(r.paradas[0].id, 'a-natal')
})

test('exclui sazonal fora da época', () => {
  const r = gerarRoteiro(
    resposta({ duracao: 'fim-de-semana', interesses: ['praias-de-rio'] }),
    atrativos,
    restaurantes,
    HOJE,
  )
  assert.ok(!r.paradas.some((p) => p.id === 'a-praia-sazonal'))
})

test('orçamento baixo exclui custo > 20 quando há alternativas', () => {
  const r = gerarRoteiro(
    resposta({ duracao: 'meio-dia', orcamento: 'baixo', interesses: ['passeios-de-barco', 'historia-ferrovia'] }),
    atrativos,
    restaurantes,
    HOJE,
  )
  assert.ok(!r.paradas.some((p) => p.id === 'a-barco-caro'))
})

test('relaxa orçamento quando faltam opções baratas', () => {
  const poucos = [item('barato', ['fotografia'], 0), item('caro', ['fotografia'], 50)]
  const r = gerarRoteiro(resposta({ orcamento: 'baixo', interesses: ['fotografia'] }), poucos, [], HOJE)
  assert.equal(r.paradas.length, 2)
})

test('fallback sem interesses não fica vazio', () => {
  const r = gerarRoteiro(resposta({ interesses: [] }), atrativos, restaurantes, HOJE)
  assert.equal(r.paradas.length, 2)
})

test('horários sequenciais começam 09:00 com 30 min entre paradas', () => {
  const r = gerarRoteiro(resposta({ duracao: 'meio-dia' }), atrativos, restaurantes, HOJE)
  assert.deepEqual(
    r.paradas.map((p) => [p.horarioInicio, p.horarioFim]),
    [
      ['09:00', '10:00'],
      ['10:30', '11:30'],
      ['12:00', '13:00'],
    ],
  )
  assert.equal(r.paradas[0].deslocamentoProximo, '~30 min de deslocamento')
  assert.equal(r.paradas[2].deslocamentoProximo, undefined)
})

test('custoTotal é a soma dos custos', () => {
  const r = gerarRoteiro(resposta({ duracao: 'dia-inteiro' }), atrativos, restaurantes, HOJE)
  const ids = new Set(r.paradas.map((p) => p.id))
  const esperado = [...atrativos, ...restaurantes]
    .filter((i) => ids.has(i.id))
    .reduce((soma, i) => soma + (i.custoEstimado ?? 0), 0)
  assert.equal(r.custoTotal, esperado)
})

test('no empate de afinidade, prefere o item com foto', () => {
  const lista = [
    item('sem-foto', ['orla-por-do-sol'], 0, { nota: 5 }),
    item('com-foto', ['orla-por-do-sol'], 0, { imagem: '/images/x.jpg' }),
  ]
  const r = gerarRoteiro(resposta({ interesses: ['orla-por-do-sol'] }), lista, [], HOJE)
  assert.equal(r.paradas[0].id, 'com-foto')
})

test('fim-de-semana gera dias=2 e paradas com dia 1 e 2', () => {
  const r = gerarRoteiro(resposta({ duracao: 'fim-de-semana' }), atrativos, restaurantes, HOJE)
  assert.equal(r.dias, 2)
  assert.deepEqual([...new Set(r.paradas.map((p) => p.dia))].sort(), [1, 2])
})
