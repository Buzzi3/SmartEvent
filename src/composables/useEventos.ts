import { ref, computed } from 'vue'

export interface Evento {
  id: number
  titulo: string
  descricao: string
  data: string
  favorito: boolean
}

const eventos = ref<Evento[]>([
  { id: 1, titulo: 'Show Rock', descricao: 'Show ao vivo', data: '10/05', favorito: false },
  { id: 2, titulo: 'Workshop Vue', descricao: 'Aprenda Vue 3', data: '12/05', favorito: false },
  { id: 3, titulo: 'Evento Tech', descricao: 'Tecnologia', data: '15/05', favorito: false }
])

export function useEventos() {

  const favoritos = computed(() =>
    eventos.value.filter(e => e.favorito)
  )

  function toggleFavorito(id: number) {
    const e = eventos.value.find(ev => ev.id === id)
    if (e) e.favorito = !e.favorito
  }

  function getEvento(id: number) {
    return eventos.value.find(e => e.id === id)
  }

  return {
    eventos,
    favoritos,
    toggleFavorito,
    getEvento
  }
}