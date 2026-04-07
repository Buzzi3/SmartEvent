<template>
  <ion-page>
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>SmartEvent</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content>
      <div class="home-center">
        <div class="container">

          <h1>Bem-vindo 👋</h1>

          <p class="descricao">
            Aqui você pode explorar eventos incríveis, salvar seus favoritos
            e gerenciar seu perfil de forma simples e rápida.
          </p>

          <ion-card>
            <ion-card-content>
              <p>
                Clique abaixo para acessar a lista completa de eventos disponíveis
                e começar a explorar tudo que o SmartEvent oferece.
              </p>

              <ion-button expand="block" size="large" @click="go('/eventos')">
                🔎 Explorar Eventos
              </ion-button>
            </ion-card-content>
          </ion-card>

          <ion-button expand="block" color="secondary" @click="go('/favoritos')">
            ⭐ Ver Favoritos
          </ion-button>

          <ion-button expand="block" fill="outline" @click="go('/perfil')">
            👤 Meu Perfil
          </ion-button>

        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardContent
} from '@ionic/vue'

const router = useRouter()

function go(path: string) {
  router.push(path)
}
</script>

<style scoped>
.home-center {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.container {
  width: 100%;
  max-width: 400px;
  padding: 16px;
  text-align: center;
}

h1 {
  margin-bottom: 8px;
}

.descricao {
  margin-bottom: 20px;
  color: #9ca3af;
}

ion-card {
  margin-bottom: 20px;
}
</style>