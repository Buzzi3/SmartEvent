<template>
  <ion-page>
    <ion-content class="ion-padding" v-if="evento">
      <h2>{{ evento.titulo }}</h2>
      <p>{{ evento.descricao }}</p>
      <p>{{ evento.data }}</p>

      <ion-button @click="toggleFavorito(evento.id)">
        {{ evento.favorito ? 'Desfavoritar' : 'Favoritar' }}
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton } from '@ionic/vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import { useEventos } from '@/composables/useEventos'

const route = useRoute()
const { getEvento, toggleFavorito } = useEventos()

const evento = computed(() =>
  getEvento(Number(route.params.id))
)
</script>