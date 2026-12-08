import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const PROIBIDO = /Canaã|Canaa|Tur Carajás|EcoTur|googleusercontent/i

function arquivos(dir: string): string[] {
  return readdirSync(dir).flatMap((nome) => {
    const caminho = join(dir, nome)
    if (statSync(caminho).isDirectory()) return arquivos(caminho)
    return /\.(ts|tsx|json)$/.test(nome) && !nome.endsWith('.test.ts') ? [caminho] : []
  })
}

test('nenhum resíduo de Canaã/Tur Carajás/EcoTur/imagens externas no app', () => {
  const comResiduo = [...arquivos('src'), 'index.html'].filter((arquivo) =>
    PROIBIDO.test(readFileSync(arquivo, 'utf-8')),
  )
  assert.deepEqual(comResiduo, [])
})
