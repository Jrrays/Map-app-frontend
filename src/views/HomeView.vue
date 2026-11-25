<script setup lang="ts">
import { LMap, LMarker, LTileLayer, LTooltip } from '@maxel01/vue-leaflet'
import { LatLng } from 'leaflet'
import { ref, useTemplateRef } from 'vue'

const getLocation = (): LatLng | null => {
  const loc = localStorage.getItem("location")
  if (!loc) {
    return null
  }

  try {
    const parsed = JSON.parse(loc)
    if (parsed && typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
      return new LatLng(parsed.lat, parsed.lon)
    }
  } catch (err) {
    console.error("Error while parsing location: ", err)
  }
  return null
}

const map = useTemplateRef('map')
const zoom = ref(13)
const center = ref<LatLng | null>(getLocation())

const onMapReady = () => {
  console.log(map.value.leafletObject)
}
</script>

<template>
  <div class="page-container">
  <div v-if="center" class="map-wrapper" >
    <LMap
    ref="map"
    :zoom="zoom"
    :max-zoom="18"
    :center="center"
    @ready="onMapReady"
    >
    <LTileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&amp;copy; <a href=&quot;https://www.openstreetmap.org/&quot;>OpenStreetMap</a> contributors"
        layer-type="base"
        name="OpenStreetMap"
      />
      <LMarker v-if="center" :lat-lng="center">
        <LTooltip>Moi</LTooltip>
      </LMarker>
  </LMap>
  </div>
  <div v-else class="error-message">
    <p>User location not found. Please set or allow your location to view the map.</p>
  </div>
  <div class="buttons">
    <v-btn>Button 1</v-btn>
    <v-btn>Button 2</v-btn>
  </div>
  </div>
</template>

<style lang="css" scoped>
.page-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 24px;
  box-sizing: border-box;
  gap: 16px
}

.map-wrapper {
  width: 100%;
  max-width: 98%;
  flex: 1;
  min-height: 0;
  border-radius: 8px;
  overflow: hidden;
}

.buttons {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-shrink: 0;
}
</style>
