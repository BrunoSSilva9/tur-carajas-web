import { test } from 'node:test'
import assert from 'node:assert/strict'
import { useQuestionarioStore } from './questionarioStore.ts'

test('aplicarSugestao mescla as respostas e marca o roteiro como gerado', () => {
  useQuestionarioStore.getState().reset()
  useQuestionarioStore.getState().aplicarSugestao({ duracao: 'meio-dia', interesses: ['natal-eventos'] })
  const estado = useQuestionarioStore.getState()
  assert.equal(estado.roteiroGerado, true)
  assert.equal(estado.resposta.duracao, 'meio-dia')
  assert.deepEqual(estado.resposta.interesses, ['natal-eventos'])
  assert.equal(estado.resposta.companhia, 'casal')
})
