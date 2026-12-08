import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type {
  Companhia,
  Duracao,
  InteresseViagem,
  NivelCaminhada,
  Orcamento,
  RespostaQuestionario,
  Transporte,
} from '../types'

interface QuestionarioState {
  resposta: RespostaQuestionario
  roteiroGerado: boolean
  setDuracao: (duracao: Duracao) => void
  setOrcamento: (orcamento: Orcamento) => void
  setCompanhia: (companhia: Companhia) => void
  toggleInteresse: (interesse: InteresseViagem) => void
  limparInteresses: () => void
  setTransporte: (transporte: Transporte) => void
  setNivelCaminhada: (nivel: NivelCaminhada) => void
  marcarRoteiroGerado: () => void
  /** aplica respostas prontas (sugestão rápida) e já marca o roteiro como gerado */
  aplicarSugestao: (parcial: Partial<RespostaQuestionario>) => void
  reset: () => void
}

const estadoInicial: RespostaQuestionario = {
  duracao: '2-3h',
  orcamento: 'medio',
  companhia: 'casal',
  interesses: ['orla-por-do-sol', 'gastronomia-regional', 'natal-eventos'],
  transporte: 'carro-proprio',
  nivelCaminhada: 'leve',
}

// Salvo no navegador: recarregar a página não apaga as respostas nem o roteiro.
export const useQuestionarioStore = create<QuestionarioState>()(
  persist(
    (set) => ({
  resposta: estadoInicial,
  roteiroGerado: false,
  setDuracao: (duracao) => set((state) => ({ resposta: { ...state.resposta, duracao } })),
  setOrcamento: (orcamento) => set((state) => ({ resposta: { ...state.resposta, orcamento } })),
  setCompanhia: (companhia) => set((state) => ({ resposta: { ...state.resposta, companhia } })),
  toggleInteresse: (interesse) =>
    set((state) => {
      const jaSelecionado = state.resposta.interesses.includes(interesse)
      return {
        resposta: {
          ...state.resposta,
          interesses: jaSelecionado
            ? state.resposta.interesses.filter((item) => item !== interesse)
            : [...state.resposta.interesses, interesse],
        },
      }
    }),
  limparInteresses: () => set((state) => ({ resposta: { ...state.resposta, interesses: [] } })),
  setTransporte: (transporte) => set((state) => ({ resposta: { ...state.resposta, transporte } })),
  setNivelCaminhada: (nivelCaminhada) =>
    set((state) => ({ resposta: { ...state.resposta, nivelCaminhada } })),
  marcarRoteiroGerado: () => set({ roteiroGerado: true }),
  aplicarSugestao: (parcial) =>
    set((state) => ({ resposta: { ...state.resposta, ...parcial }, roteiroGerado: true })),
  reset: () => set({ resposta: estadoInicial, roteiroGerado: false }),
    }),
    {
      name: 'trilho-para-questionario',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ resposta: state.resposta, roteiroGerado: state.roteiroGerado }),
    },
  ),
)
