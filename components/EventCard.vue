<template>
  <ion-card>
    <ion-card-header>
      <ion-card-title>{{ evento.titulo }}</ion-card-title>
    </ion-card-header>

    <ion-card-content>
      <p>{{ evento.descricao }}</p>
      <p>{{ evento.data }}</p>

      <ion-button @click="emit('favoritar', evento.id)">
        {{ evento.favorito ? 'Desfavoritar' : 'Favoritar' }}
      </ion-button>

      <ion-button @click="emit('detalhe', evento.id)">
        Detalhes
      </ion-button>
    </ion-card-content>
  </ion-card>
</template>

<script setup lang="ts">
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/vue'

import type { Evento } from '@/composables/useEventos'

const props = defineProps<{
  evento: Evento
}>()

const emit = defineEmits<{
  (e: 'favoritar', id: number): void
  (e: 'detalhe', id: number): void
}>()

const evento = props.evento
</script>

<style scoped>
p {
  margin: 4px 0;
}
</style>