import eventosData from '../data/eventos.json'
import type { Evento } from '../types'

// Eventos reais de Marabá, com fonte — ver aviso em src/data/eventos.json
const eventos = eventosData.eventos as Evento[]

export async function listarEventos(): Promise<Evento[]> {
  return eventos
}

export async function buscarEventoPorId(id: string): Promise<Evento | undefined> {
  return eventos.find((evento) => evento.id === id)
}
