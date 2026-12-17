<script setup lang="ts">
import { ref } from 'vue';
import { useAuthStore } from '@/stores/userAuth';
import router from '@/router';

const form = ref(false)
const username = ref<string | null>(null)
const password = ref<string | null>(null)
const loading = ref(false)
const errorMessage = ref("")
const store = useAuthStore()

async function onSubmit() {
  if (!form.value || !username.value || ! password.value) return

  errorMessage.value = ""
  loading.value = true

  try {
    await store.login(username.value, password.value)
    await router.push({name: 'home'})
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : "Login failed"
  } finally {
    loading.value = false
  }
}

function required(v : string) {
  return !! v || "field is required"
}
</script>

<template>
  <h1 class="title">Login view</h1>
  <v-card class="mx-auto px-6 py-8" max-width="344">
    <v-form v-model="form" @submit.prevent="onSubmit">
      <v-text-field label="Username" v-model="username" :readonly="loading" :rules="[required]"/>
      <v-text-field label="Password" type="password" v-model="password" :readonly="loading" :rules="[required]"/>
      <br />
      <v-btn :disabled="!form" :loading="loading" color="success" type="submit" variant="outlined" block>Sign in</v-btn>
    </v-form>
  </v-card>
</template>

<style lang="css" scoped>
  .title {
    text-align: center;
  }
</style>
