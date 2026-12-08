export interface Parada {
  id: string
  nome: string
  categoria: string
  categoriaCor: string
  horarioInicio: string
  horarioFim: string
  duracao: string
  imagem: string
  infoExtra: string
  deslocamentoProximo?: string
  /** 1 ou 2 (roteiro de fim de semana) */
  dia?: number
}

export const paradasIniciais: Parada[] = [
  {
    id: 'parada-museu',
    nome: 'Museu Municipal Francisco Coelho',
    categoria: 'Cultura',
    categoriaCor: 'bg-tertiary text-on-tertiary',
    horarioInicio: '09:00',
    horarioFim: '10:00',
    duracao: '1h',
    imagem: '/images/atrativos/atr-museu-francisco-coelho.jpg',
    infoExtra: 'Gratuito',
    deslocamentoProximo: 'A pé (mesma praça)',
  },
  {
    id: 'parada-casinha',
    nome: 'Casinha do Papai Noel · Praça Duque de Caxias',
    categoria: 'Natal',
    categoriaCor: 'bg-secondary-container text-on-secondary-container',
    horarioInicio: '10:00',
    horarioFim: '10:45',
    duracao: '45min',
    imagem: '/images/atrativos/atr-natal-casinha-papai-noel.jpg',
    infoExtra: 'Gratuito',
    deslocamentoProximo: '~15 min de deslocamento',
  },
  {
    id: 'parada-ilha-verde',
    nome: 'Almoço no Ilha Verde',
    categoria: 'Gastronomia',
    categoriaCor: 'bg-secondary text-on-secondary',
    horarioInicio: '11:30',
    horarioFim: '12:45',
    duracao: '1h15',
    imagem: '/images/restaurantes/rest-ilha-verde.jpg',
    infoExtra: 'Custo est.: R$ 60',
    deslocamentoProximo: '~15 min de deslocamento',
  },
  {
    id: 'parada-orla',
    nome: 'Pôr do sol na Orla Sebastião Miranda',
    categoria: 'Orla',
    categoriaCor: 'bg-primary text-on-primary',
    horarioInicio: '17:00',
    horarioFim: '18:30',
    duracao: '1h30',
    imagem: '/images/atrativos/atr-orla-sebastiao-miranda.jpg',
    infoExtra: 'Gratuito',
  },
]
