<script setup lang="ts">
import { ref } from 'vue';

const form = ref(false)
const username = ref(null)
const password = ref(null)
const loading = ref(false)

function onSubmit() {
  if (form.value) return
  loading.value = true
  setTimeout(() => (loading.value = false), 2000)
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
