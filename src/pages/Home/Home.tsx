import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Atrativo } from '../../types'
import { listarAtrativos } from '../../services/atrativosService'
import { CreditoFoto } from '../../components/ui/CreditoFoto'

const IDS_DESTAQUES = ['atr-orla-sebastiao-miranda', 'atr-museu-francisco-coelho', 'atr-estacao-ferroviaria']

export function Home() {
  const [atrativos, setAtrativos] = useState<Atrativo[]>([])

  useEffect(() => {
    listarAtrativos().then(setAtrativos)
  }, [])

  const natal = atrativos.filter((item) => item.destaqueNatal)
  const destaques = IDS_DESTAQUES.map((id) => atrativos.find((item) => item.id === id)).filter(
    (item): item is Atrativo => Boolean(item),
  )

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto px-margin pt-space-md pb-space-xl gap-space-lg">
      {/* Hero */}
      <section className="relative rounded-xl overflow-hidden min-h-[360px] flex flex-col justify-end p-space-lg bg-surface-container">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/atrativos/atr-orla-sebastiao-miranda.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
        <span className="absolute top-2 right-2 z-10 rounded bg-black/45 px-1.5 py-0.5 text-[10px] text-white">
          Foto: SEMTUR Marabá
        </span>
        <div className="relative z-10 flex flex-col gap-space-sm text-surface-bright">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary-fixed">
            Rios, história & cultura
          </span>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-surface-bright tracking-tight leading-tight">
            Viva Marabá, a cidade do encontro dos rios
          </h1>
          <p className="font-body-sm text-body-sm text-surface-variant/90">
            Roteiros sob medida entre o Tocantins e o Itacaiúnas: orla, núcleo histórico, gastronomia
            paraense e a programação da cidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-space-sm pt-space-xs">
            <Link
              to="/questionario"
              className="w-full flex items-center justify-center gap-space-xs bg-primary-fixed hover:bg-primary-fixed-dim text-on-primary-fixed font-label-lg text-label-lg py-space-md px-space-lg rounded-lg shadow-sm transition-all active:scale-[0.98]"
            >
              <span className="material-symbols-outlined text-[20px]">route</span>
              <span>Criar meu roteiro</span>
            </Link>
            <Link
              to="/catalogo"
              className="w-full flex items-center justify-center gap-space-xs bg-surface-bright/20 hover:bg-surface-bright/30 backdrop-blur-md text-surface-bright font-label-lg text-label-lg py-space-md px-space-lg rounded-lg transition-all active:scale-[0.98]"
            >
              <span>Explorar atrativos</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Natal em Marabá */}
      {natal.length > 0 && (
        <section className="flex flex-col gap-space-sm">
          <div className="flex items-end justify-between gap-space-sm">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
                Tema 2026: “O encontro”
              </span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
                Natal em Marabá 🎄
              </h2>
            </div>
            <Link
              to="/eventos"
              className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-0.5 shrink-0"
            >
              Programação
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div className="flex gap-space-sm overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-px-margin pb-1 -mx-margin px-margin">
            {natal.map((item) => (
              <Link
                to="/catalogo"
                key={item.id}
                className="snap-start shrink-0 w-64 rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm flex flex-col"
              >
                <div className="relative h-36 w-full bg-gradient-to-br from-secondary/70 to-primary/70 flex items-center justify-center">
                  {item.imagem ? (
                    <>
                      <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${item.imagem}')` }}
                      />
                      <CreditoFoto credito={item.creditoImagem} />
                    </>
                  ) : (
                    <span className="material-symbols-outlined text-[40px] text-on-primary">park</span>
                  )}
                </div>
                <div className="p-space-sm flex flex-col gap-0.5">
                  <h3 className="font-title-md text-[15px] font-semibold text-on-surface leading-snug">
                    {item.nome}
                  </h3>
                  <span className="flex items-center gap-1 font-body-sm text-[12px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-[14px] text-secondary">location_on</span>
                    {item.localizacao.bairro}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Fim de ano */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <Link
          to="/eventos/evt-natal-de-luz-espetaculo"
          className="flex items-center gap-space-md p-space-md bg-secondary-fixed/60 hover:bg-secondary-fixed rounded-xl transition-all active:scale-[0.98]"
        >
          <span className="w-11 h-11 rounded-full bg-secondary/15 flex items-center justify-center text-secondary shrink-0">
            <span className="material-symbols-outlined text-[22px]">theater_comedy</span>
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-title-md text-[15px] font-semibold text-on-surface leading-tight">
              Natal de Luz · 18 e 19/12
            </span>
            <span className="font-body-sm text-[12px] text-on-surface-variant leading-tight mt-0.5">
              Espetáculo em frente ao Museu Municipal
            </span>
          </div>
        </Link>
        <Link
          to="/eventos/evt-reveillon-maraba"
          className="flex items-center gap-space-md p-space-md bg-primary-fixed/50 hover:bg-primary-fixed rounded-xl transition-all active:scale-[0.98]"
        >
          <span className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[22px]">celebration</span>
          </span>
          <div className="flex flex-col min-w-0">
            <span className="font-title-md text-[15px] font-semibold text-on-surface leading-tight">
              Réveillon 2026/27
            </span>
            <span className="font-body-sm text-[12px] text-on-surface-variant leading-tight mt-0.5">
              Programação a anunciar pela Prefeitura
            </span>
          </div>
        </Link>
      </div>

      {/* Acesso rápido: Calendário de Eventos */}
      <Link
        to="/eventos"
        className="w-full flex items-center justify-between p-space-md bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant/40 rounded-xl shadow-sm transition-all active:scale-[0.98]"
      >
        <div className="flex items-center gap-space-md">
          <span className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
            <span className="material-symbols-outlined text-[22px]">calendar_month</span>
          </span>
          <div className="flex flex-col items-start text-left">
            <span className="font-headline-sm text-title-md text-on-surface leading-tight">
              Calendário de Eventos
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight mt-0.5">
              Natal, Réveillon e a programação da cidade
            </span>
          </div>
        </div>
        <span className="material-symbols-outlined text-[22px] text-primary">chevron_right</span>
      </Link>

      {/* Destaques */}
      <section className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
            Para conhecer Marabá
          </h2>
          <Link
            to="/catalogo"
            className="font-label-md text-label-md text-secondary hover:underline flex items-center gap-0.5"
          >
            Ver todos
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        <div className="flex flex-col gap-space-md">
          {destaques.map((item) => (
            <Link
              to="/catalogo"
              key={item.id}
              className="group rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm flex flex-col"
            >
              <div className="relative w-full h-44 bg-gradient-to-br from-primary/70 to-primary-container/70">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${item.imagem}')` }}
                />
                <CreditoFoto credito={item.creditoImagem} />
              </div>
              <div className="p-space-md flex flex-col gap-1">
                <h3 className="font-title-md text-title-md text-on-surface">{item.nome}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {item.descricaoCurta}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
