import type { Companhia } from '../../../types'

const opcoes: {
  valor: Companhia
  icone: string
  iconePreenchido?: boolean
  tag: string
  titulo: string
  descricao: string
  dica: string
}[] = [
  {
    valor: 'sozinho',
    icone: 'hiking',
    tag: 'Paz & Aventura',
    titulo: 'Sozinho',
    descricao: 'Caminhadas pela orla, museus e o ritmo tranquilo da beira-rio.',
    dica: 'Para quem viaja só, a Marabá Pioneira reúne em poucos quarteirões a orla, o Museu Municipal e as praças históricas — dá para fazer tudo a pé.',
  },
  {
    valor: 'casal',
    icone: 'favorite',
    iconePreenchido: true,
    tag: 'Romântico',
    titulo: 'Em Casal',
    descricao: 'Pôr do sol na orla e gastronomia intimista.',
    dica: 'Para casais, o pôr do sol na orla, de frente para o encontro dos rios Tocantins e Itacaiúnas, é uma das paradas mais bonitas da cidade.',
  },
  {
    valor: 'familia',
    icone: 'family_restroom',
    tag: 'Acessível',
    titulo: 'Família',
    descricao: 'Praças iluminadas, orla com espaço para as crianças e passeios curtos.',
    dica: 'Com a família, a decoração de Natal — como a árvore gigante com túneis de luz na entrada da Marabá Pioneira — rende fotos e passeio noturno sem pressa.',
  },
  {
    valor: 'amigos',
    icone: 'groups',
    tag: 'Social & Ação',
    titulo: 'Amigos',
    descricao: 'Praias de rio, passeios de barco e programação cultural da cidade.',
    dica: 'Para a turma reunida, na temporada de praias (maio a outubro) o barco sai da orla rumo à Praia do Tucunaré; no fim de ano, a agenda é Natal de Luz e Réveillon.',
  },
]

interface EtapaCompanhiaProps {
  valor: Companhia
  onSelecionar: (valor: Companhia) => void
}

export function EtapaCompanhia({ valor, onSelecionar }: EtapaCompanhiaProps) {
  const selecionada = opcoes.find((opcao) => opcao.valor === valor) ?? opcoes[1]

  return (
    <>
      <div
        aria-label="Selecione com quem vai viajar"
        role="radiogroup"
        className="grid grid-cols-2 gap-space-sm mb-space-lg"
      >
        {opcoes.map((opcao) => {
          const selecionado = opcao.valor === valor
          return (
            <button
              key={opcao.valor}
              type="button"
              role="radio"
              aria-checked={selecionado}
              onClick={() => onSelecionar(opcao.valor)}
              className={`relative flex flex-col text-left p-space-md rounded-xl transition-all duration-200 active:scale-[0.98] ${
                selecionado
                  ? 'bg-[#1B5E20]/[0.06] border-2 border-primary shadow-sm'
                  : 'bg-surface-container-lowest border border-transparent shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-space-sm">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selecionado ? 'bg-[#F3EFE6] text-primary shadow-sm' : 'bg-surface-container text-primary'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={
                      selecionado && opcao.iconePreenchido
                        ? { fontVariationSettings: "'FILL' 1" }
                        : undefined
                    }
                  >
                    {opcao.icone}
                  </span>
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    selecionado
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'border-2 border-[#D1D5DB] bg-transparent'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[16px] ${
                      selecionado ? 'text-on-primary' : 'text-transparent'
                    }`}
                  >
                    check
                  </span>
                </div>
              </div>
              <span className="inline-block self-start font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-[#F3EFE6] text-[#4B5563] mb-1.5 font-medium">
                {opcao.tag}
              </span>
              <h2 className="font-title-md text-title-md text-on-surface mb-1">{opcao.titulo}</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-snug">
                {opcao.descricao}
              </p>
            </button>
          )
        })}
      </div>

      <div className="flex items-start gap-space-sm p-space-md rounded-xl bg-surface-container-low mb-space-xl">
        <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0 mt-0.5">
          <span className="material-symbols-outlined text-[18px]">wb_sunny</span>
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-label-md text-label-md text-on-surface font-semibold">
            Dica de Marabá
          </span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">{selecionada.dica}</p>
        </div>
      </div>
    </>
  )
}
