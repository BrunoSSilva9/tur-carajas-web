import type { Categoria } from '../../types'

export const categoriaInfo: Record<Categoria, { label: string; icone: string; classeBadge: string; classePlaceholder: string }> = {
  natureza: {
    label: 'Natureza',
    icone: 'forest',
    classeBadge: 'bg-primary text-on-primary',
    classePlaceholder: 'from-primary/70 to-primary-container/70 text-on-primary',
  },
  'praca-parque': {
    label: 'Praça / Parque',
    icone: 'park',
    classeBadge: 'bg-primary-container text-on-primary-container',
    classePlaceholder: 'from-primary-container/70 to-primary-fixed/70 text-on-primary-container',
  },
  cultura: {
    label: 'Cultura',
    icone: 'festival',
    classeBadge: 'bg-tertiary text-on-tertiary',
    classePlaceholder: 'from-tertiary/70 to-tertiary-container/70 text-on-tertiary',
  },
  gastronomia: {
    label: 'Gastronomia',
    icone: 'restaurant',
    classeBadge: 'bg-secondary text-on-secondary',
    classePlaceholder: 'from-secondary/70 to-secondary-container/70 text-on-secondary',
  },
  hospedagem: {
    label: 'Hospedagem',
    icone: 'hotel',
    classeBadge: 'bg-secondary-container text-on-secondary-container',
    classePlaceholder: 'from-secondary-container/70 to-secondary-fixed/70 text-on-secondary-container',
  },
  artesanato: {
    label: 'Artesanato',
    icone: 'palette',
    classeBadge: 'bg-tertiary text-on-tertiary',
    classePlaceholder: 'from-tertiary/70 to-tertiary-container/70 text-on-tertiary',
  },
  agricultura: {
    label: 'Agricultura',
    icone: 'agriculture',
    classeBadge: 'bg-primary text-on-primary',
    classePlaceholder: 'from-primary/70 to-primary-container/70 text-on-primary',
  },
  comercio: {
    label: 'Comércio Local',
    icone: 'storefront',
    classeBadge: 'bg-tertiary text-on-tertiary',
    classePlaceholder: 'from-tertiary/70 to-tertiary-container/70 text-on-tertiary',
  },
}
