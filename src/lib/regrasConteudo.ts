import type { ConteudoBase, QuartoHospedagem } from '../types/index.ts'

export function disponivelNoMes(item: Pick<ConteudoBase, 'mesesDisponiveis'>, mes: number): boolean {
  if (!item.mesesDisponiveis || item.mesesDisponiveis.length === 0) return true
  return item.mesesDisponiveis.includes(mes)
}

export function precoAPartirDe(quartos?: QuartoHospedagem[]): number | null {
  if (!quartos || quartos.length === 0) return null
  return Math.min(...quartos.map((quarto) => quarto.precoNoite))
}
