import { test } from 'node:test'
import assert from 'node:assert/strict'

// localStorage falso, instalado antes de carregar o store
const dados = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => dados.get(k) ?? null,
    setItem: (k: string, v: string) => void dados.set(k, v),
    removeItem: (k: string) => void dados.delete(k),
  },
})

test('respostas e roteiro gerado ficam salvos no navegador', async () => {
  const { useQuestionarioStore } = await import('./questionarioStore.ts')
  useQuestionarioStore.getState().aplicarSugestao({ duracao: 'dia-inteiro' })
  const salvo = JSON.parse(dados.get('trilho-para-questionario') ?? '{}')
  assert.equal(salvo.state.roteiroGerado, true)
  assert.equal(salvo.state.resposta.duracao, 'dia-inteiro')
})
