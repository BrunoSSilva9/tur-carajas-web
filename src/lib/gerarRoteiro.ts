import type { Categoria, ConteudoBase, Duracao, Orcamento, RespostaQuestionario } from '../types/index.ts'
import type { Parada } from '../pages/Roteiro/tipos.ts'
import { disponivelNoMes } from './regrasConteudo.ts'

export interface RoteiroGerado {
  paradas: Parada[]
  duracaoTotalMin: number
  custoTotal: number
  dias: 1 | 2
}

const TETO_ORCAMENTO: Record<Orcamento, number> = { baixo: 20, medio: 80, alto: Infinity }
const ATRATIVOS_POR_DIA: Record<Duracao, number> = {
  '2-3h': 2,
  'meio-dia': 3,
  'dia-inteiro': 4,
  'fim-de-semana': 3,
}
const INICIO_DIA = 9 * 60
const HORA_ALMOCO = 11 * 60 + 30
const DESLOCAMENTO_MIN = 30
const HORA_LUZES_NATAL = 18 * 60

const categoriaVisual: Record<Categoria, { label: string; cor: string }> = {
  natureza: { label: 'Natureza', cor: 'bg-primary text-on-primary' },
  'praca-parque': { label: 'Praça / Parque', cor: 'bg-primary-container text-on-primary-container' },
  cultura: { label: 'Cultura', cor: 'bg-tertiary text-on-tertiary' },
  gastronomia: { label: 'Gastronomia', cor: 'bg-secondary text-on-secondary' },
  hospedagem: { label: 'Hospedagem', cor: 'bg-secondary-container text-on-secondary-container' },
  artesanato: { label: 'Artesanato', cor: 'bg-tertiary text-on-tertiary' },
  agricultura: { label: 'Agricultura', cor: 'bg-primary text-on-primary' },
  comercio: { label: 'Comércio Local', cor: 'bg-tertiary text-on-tertiary' },
}

function hhmm(minutos: number): string {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

export function formatarDuracao(minutos: number): string {
  const h = Math.floor(minutos / 60)
  const m = minutos % 60
  if (h === 0) return `${m}min`
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, '0')}`
}

/** Escolhe os itens um a um, priorizando os que cobrem interesses ainda não atendidos
 * (para cada interesse marcado aparecer no roteiro); itens sem foto perdem um ponto.
 * Respeita o orçamento e o relaxa (pelos mais baratos) quando faltam opções. */
function selecionar(itens: ConteudoBase[], resposta: RespostaQuestionario, quantidade: number): ConteudoBase[] {
  const teto = TETO_ORCAMENTO[resposta.orcamento]
  const casa = (item: ConteudoBase) => (item.interesses ?? []).filter((i) => resposta.interesses.includes(i))

  const restantes = itens.filter((item) => (item.custoEstimado ?? 0) <= teto)
  const escolhidos: ConteudoBase[] = []
  const cobertos = new Set<string>()
  while (escolhidos.length < quantidade && restantes.length > 0) {
    const valor = (item: ConteudoBase) =>
      casa(item).filter((i) => !cobertos.has(i)).length - (item.imagem ? 0 : 1)
    let melhor = 0
    for (let i = 1; i < restantes.length; i++) {
      const a = restantes[i]
      const b = restantes[melhor]
      const diferenca =
        valor(a) - valor(b) ||
        Number(Boolean(a.imagem)) - Number(Boolean(b.imagem)) ||
        casa(a).length - casa(b).length ||
        (a.nota ?? 0) - (b.nota ?? 0)
      if (diferenca > 0) melhor = i
    }
    const [escolhido] = restantes.splice(melhor, 1)
    casa(escolhido).forEach((i) => cobertos.add(i))
    escolhidos.push(escolhido)
  }

  const fora = itens
    .filter((item) => (item.custoEstimado ?? 0) > teto)
    .sort((a, b) => (a.custoEstimado ?? 0) - (b.custoEstimado ?? 0))
  return [...escolhidos, ...fora].slice(0, quantidade)
}

export function gerarRoteiro(
  resposta: RespostaQuestionario,
  atrativos: ConteudoBase[],
  restaurantes: ConteudoBase[],
  hoje: Date,
): RoteiroGerado {
  const mes = hoje.getMonth() + 1
  const elegivel = (item: ConteudoBase) => Boolean(item.duracaoMin) && disponivelNoMes(item, mes)

  const dias: 1 | 2 = resposta.duracao === 'fim-de-semana' ? 2 : 1
  const porDia = ATRATIVOS_POR_DIA[resposta.duracao]
  const comAlmoco =
    resposta.duracao === 'dia-inteiro' ||
    resposta.duracao === 'fim-de-semana' ||
    (resposta.duracao === 'meio-dia' && resposta.interesses.includes('gastronomia-regional'))

  const atrativosEscolhidos = selecionar(atrativos.filter(elegivel), resposta, porDia * dias)
  const restaurantesEscolhidos = comAlmoco
    ? selecionar(restaurantes.filter(elegivel), resposta, dias)
    : []

  const paradas: Parada[] = []
  let duracaoTotalMin = 0
  let custoTotal = 0

  for (let dia = 1; dia <= dias; dia++) {
    const doDia = atrativosEscolhidos.slice((dia - 1) * porDia, dia * porDia)
    // Pontos de Natal ficam para o fim do dia: as luzes só acendem à noite.
    const natal = doDia.filter((item) => item.destaqueNatal)
    const outros = doDia.filter((item) => !item.destaqueNatal)
    const almoco: ConteudoBase | undefined = restaurantesEscolhidos[dia - 1]
    const sequencia: ConteudoBase[] = []
    let relogio = INICIO_DIA
    let almocoPendente: ConteudoBase | undefined = almoco
    for (const item of outros) {
      if (almocoPendente && relogio >= HORA_ALMOCO) {
        sequencia.push(almocoPendente)
        relogio += (almocoPendente.duracaoMin ?? 0) + DESLOCAMENTO_MIN
        almocoPendente = undefined
      }
      sequencia.push(item)
      relogio += (item.duracaoMin ?? 0) + DESLOCAMENTO_MIN
    }
    if (almocoPendente) sequencia.push(almocoPendente)
    sequencia.push(...natal)

    // Sem almoço, o dia inteiro desliza para a tarde e termina nas luzes de Natal.
    const tempoAntesDoNatal = sequencia
      .slice(0, sequencia.length - natal.length)
      .reduce((total, item) => total + (item.duracaoMin ?? 0) + DESLOCAMENTO_MIN, 0)
    relogio =
      natal.length > 0 && !almoco ? Math.max(INICIO_DIA, HORA_LUZES_NATAL - tempoAntesDoNatal) : INICIO_DIA

    sequencia.forEach((item, indice) => {
      if (item.destaqueNatal && relogio < HORA_LUZES_NATAL) {
        relogio = HORA_LUZES_NATAL
        const anterior = paradas[paradas.length - 1]
        if (indice > 0 && anterior) anterior.deslocamentoProximo = 'Pausa livre · as luzes de Natal acendem às 18h'
      }
      const duracao = item.duracaoMin ?? 0
      const custo = item.custoEstimado ?? 0
      const ultima = indice === sequencia.length - 1
      const visual = categoriaVisual[item.categoria]
      paradas.push({
        id: item.id,
        nome: item.nome,
        categoria: item.destaqueNatal ? 'Natal' : visual.label,
        categoriaCor: item.destaqueNatal ? 'bg-secondary-container text-on-secondary-container' : visual.cor,
        horarioInicio: hhmm(relogio),
        horarioFim: hhmm(relogio + duracao),
        duracao: formatarDuracao(duracao),
        imagem: item.imagem,
        infoExtra: custo === 0 ? 'Gratuito' : `Custo est.: R$ ${custo}`,
        deslocamentoProximo: ultima ? undefined : '~30 min de deslocamento',
        dia,
      })
      duracaoTotalMin += duracao + (ultima ? 0 : DESLOCAMENTO_MIN)
      custoTotal += custo
      relogio += duracao + DESLOCAMENTO_MIN
    })
  }

  return { paradas, duracaoTotalMin, custoTotal, dias }
}
