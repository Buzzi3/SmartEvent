<template>
  <ion-page>
    <ion-content>
      <ion-list>
        <ion-item v-for="e in eventos" :key="e.id">
          <EventCard
            :evento="e"
            @favoritar="toggleFavorito"
            @detalhe="irDetalhe"
          />
        </ion-item>
      </ion-list>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonList, IonItem } from '@ionic/vue'

import { useEventos } from '@/composables/useEventos'
import { useRouter } from 'vue-router'

const { eventos, toggleFavorito } = useEventos()
const router = useRouter()

function irDetalhe(id: number) {
  router.push(`/eventos/${id}`)
}
</script>