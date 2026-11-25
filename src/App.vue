<script setup lang="ts">

if (!('geolocation' in navigator)) {
  console.error("Geolocation not supported")
}
navigator.geolocation.getCurrentPosition(
  (position) => {
    const coords = {
      lat: position.coords.latitude,
      lon: position.coords.longitude
    }
    localStorage.setItem("location", JSON.stringify(coords))
  }, (err) => {
    console.error("Error while caching location: ", err)
  }, {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 60000
}
)
</script>

<template>
  <v-app>
    <v-app-bar title="Map App">
      <template v-slot:prepend></template>
    </v-app-bar>
    <v-main>
      <router-view v-slot="{ Component }">
        <v-fade-transition hide-on-leave>
          <component :is="Component" />
        </v-fade-transition>
      </router-view>
    </v-main>
  </v-app>
</template>

<style scoped></style>
