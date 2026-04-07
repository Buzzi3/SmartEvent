<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div v-if="favoritos.length === 0">
        Nenhum favorito ainda.
      </div>

      <EventCard
        v-for="e in favoritos"
        :key="e.id"
        :evento="e"
        @favoritar="toggleFavorito"
      />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent } from '@ionic/vue'

import { useEventos } from '@/composables/useEventos'

const { favoritos, toggleFavorito } = useEventos()
</script>