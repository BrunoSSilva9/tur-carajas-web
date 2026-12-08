import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type { Negocio } from '../../types'
import { buscarNegocioPorId } from '../../services/negociosService'
import { CreditoFoto } from '../../components/ui/CreditoFoto'
import { categoriaInfo } from '../Catalogo/categoriaInfo'
import { urlRotaGoogleMaps } from '../../lib/compartilhar'

export function PerfilNegocio() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [negocio, setNegocio] = useState<Negocio | undefined>(undefined)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    if (!id) return
    buscarNegocioPorId(id).then((resultado) => {
      setNegocio(resultado)
      setCarregando(false)
    })
  }, [id])

  if (carregando) {
    return <p className="px-margin text-on-surface-variant">Carregando...</p>
  }

  if (!negocio) {
    return (
      <div className="px-margin flex flex-col gap-space-md items-center text-center py-space-xl">
        <p className="text-on-surface-variant">Negócio não encontrado.</p>
        <button type="button" onClick={() => navigate('/catalogo')} className="text-primary underline">
          Voltar ao catálogo
        </button>
      </div>
    )
  }

  const info = categoriaInfo[negocio.categoria]

  return (
    <div className="flex flex-col w-full md:max-w-2xl md:mx-auto pb-space-xl">
      <div className="px-margin pt-space-sm pb-space-sm flex items-center gap-space-sm">
        <button
          aria-label="Voltar"
          type="button"
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
        </button>
        <span className="font-title-md text-title-md text-on-surface">Negócio local</span>
      </div>

      <div className="px-margin flex flex-col gap-space-lg">
        <div
          className={`relative h-52 w-full overflow-hidden rounded-2xl bg-gradient-to-br ${info.classePlaceholder} flex items-center justify-center`}
        >
          {negocio.imagem ? (
            <>
              <img src={negocio.imagem} alt={negocio.nome} className="absolute inset-0 h-full w-full object-cover" />
              <CreditoFoto credito={negocio.creditoImagem} />
            </>
          ) : (
            <span className="material-symbols-outlined text-[48px]">{info.icone}</span>
          )}
          <span
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${info.classeBadge}`}
          >
            {info.label}
          </span>
        </div>

        <div className="flex flex-col gap-space-xs">
          <h1 className="font-headline-sm text-headline-sm text-on-surface">{negocio.nome}</h1>
          <div className="flex items-center gap-1 text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px] text-primary">location_on</span>
            <span className="font-body-md text-body-md">{negocio.localizacao.bairro}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-space-md rounded-2xl shadow-sm">
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {negocio.descricaoCurta}
          </p>
        </div>

        <div className="flex flex-col gap-space-sm">
          <a
            href={urlRotaGoogleMaps([{ nome: `${negocio.nome}, ${negocio.localizacao.bairro}` }])}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]">map</span>
            Ver no Google Maps
          </a>
          {negocio.contatoWhatsapp && (
            <a
              href={`https://wa.me/${negocio.contatoWhatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-12 rounded-xl bg-surface-container text-primary font-label-lg text-label-lg flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
              Falar no WhatsApp
            </a>
          )}
        </div>

        <div className="flex items-start gap-space-sm p-space-md rounded-xl bg-secondary-fixed/50">
          <span className="material-symbols-outlined text-[20px] text-secondary">storefront</span>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Em breve, empreendedores de Marabá poderão cadastrar o próprio negócio no Trilho Pará e
            aparecer nos roteiros dos visitantes.
          </p>
        </div>
      </div>
    </div>
  )
}
