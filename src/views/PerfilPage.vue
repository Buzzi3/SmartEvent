<template>
  <ion-page>
    <ion-content class="ion-padding">
      <h2>Perfil</h2>

      <ion-input v-model="nome" placeholder="Digite seu nome" />

      <p>{{ nome }}</p>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonInput } from '@ionic/vue'
import { ref, watch } from 'vue'

const nome = ref('')

watch(nome, (novo) => {
  console.log('Nome alterado:', novo)
})
</script>