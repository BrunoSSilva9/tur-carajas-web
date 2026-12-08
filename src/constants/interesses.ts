import type { InteresseViagem } from '../types'

export const opcoesInteresses: { valor: InteresseViagem; label: string; icone: string }[] = [
  { valor: 'praias-de-rio', label: 'Praias de Rio & Banho', icone: 'beach_access' },
  { valor: 'orla-por-do-sol', label: 'Orla & Pôr do Sol no Encontro dos Rios', icone: 'wb_twilight' },
  { valor: 'passeios-de-barco', label: 'Passeios de Barco', icone: 'sailing' },
  { valor: 'historia-ferrovia', label: 'História, Museus & Ferrovia', icone: 'train' },
  { valor: 'gastronomia-regional', label: 'Gastronomia Paraense & Peixes de Rio', icone: 'restaurant' },
  { valor: 'artesanato-cultura', label: 'Artesanato & Cultura Local', icone: 'palette' },
  { valor: 'natal-eventos', label: 'Natal & Eventos da Cidade', icone: 'celebration' },
  { valor: 'fotografia', label: 'Fotografia', icone: 'photo_camera' },
]
