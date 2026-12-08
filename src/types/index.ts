export type Categoria =
  | 'natureza'
  | 'praca-parque'
  | 'cultura'
  | 'gastronomia'
  | 'hospedagem'
  | 'artesanato'
  | 'agricultura'
  | 'comercio'

export interface Localizacao {
  bairro: string
  endereco?: string
  latitude?: number
  longitude?: number
}

export interface ConteudoBase {
  id: string
  nome: string
  categoria: Categoria
  descricaoCurta: string
  localizacao: Localizacao
  contatoWhatsapp?: string
  imagem: string
  creditoImagem?: string
  fonteImagemUrl?: string
  nota?: number
  avaliacoes?: number
  /** interesses do questionário que este item atende (usado pelo roteiro) */
  interesses?: InteresseViagem[]
  /** tempo típico de visita, em minutos */
  duracaoMin?: number
  /** custo estimado por pessoa em R$; 0 = gratuito */
  custoEstimado?: number
  /** meses (1–12) em que o item existe/funciona; ausente = ano todo */
  mesesDisponiveis?: number[]
  /** ex.: "Disponível de maio a outubro" */
  sazonalLabel?: string
  /** aparece na seção "Natal em Marabá" */
  destaqueNatal?: boolean
}

export type Atrativo = ConteudoBase
export type Negocio = ConteudoBase
export type Restaurante = ConteudoBase

export interface QuartoHospedagem {
  id: string
  nome: string
  capacidade: string
  tamanhoM2?: number
  precoNoite: number
}

export interface Hospedagem extends ConteudoBase {
  descricaoCompleta?: string
  amenidades?: string[]
  /** só preencher quartos/preços com fonte confirmada */
  quartos?: QuartoHospedagem[]
}

export type CategoriaEvento =
  | 'cultura'
  | 'gastronomia'
  | 'natureza-aventura'
  | 'esporte'
  | 'festas-fim-de-ano'

export interface ProgramacaoItem {
  horario: string
  periodo: string
  titulo: string
  local: string
  descricao: string
  tag: string
  gratuito: boolean
}

export interface Evento {
  id: string
  nome: string
  categoria: CategoriaEvento
  descricaoCurta: string
  dataLabel: string
  local: string
  gratuito: boolean
  icone: string
  imagem?: string
  creditoImagem?: string
  /** página de origem da informação do evento */
  fonteUrl?: string
  programacao: ProgramacaoItem[]
}

export type Orcamento = 'baixo' | 'medio' | 'alto'
export type Duracao = '2-3h' | 'meio-dia' | 'dia-inteiro' | 'fim-de-semana'
export type Companhia = 'sozinho' | 'casal' | 'familia' | 'amigos'

export type InteresseViagem =
  | 'praias-de-rio'
  | 'orla-por-do-sol'
  | 'passeios-de-barco'
  | 'historia-ferrovia'
  | 'gastronomia-regional'
  | 'artesanato-cultura'
  | 'natal-eventos'
  | 'fotografia'

export type Transporte = 'carro-proprio' | 'transporte-local' | 'trilha-guiada'
export type NivelCaminhada = 'leve' | 'moderado' | 'intenso'

export interface RespostaQuestionario {
  duracao: Duracao
  orcamento: Orcamento
  companhia: Companhia
  interesses: InteresseViagem[]
  transporte: Transporte
  nivelCaminhada: NivelCaminhada
}
