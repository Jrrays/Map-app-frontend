import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isInitialized = ref(false)

  const isAuthenticated = computed(() => user.value !== null)

  const url = new URL("http://" + import.meta.env.VITE_SERVER_HOST + ":" + import.meta.env.VITE_SERVER_PORT)

  //Sync the store with the HttpOnly when the ap starts

  async function fetchUser() {
    try {
      const res = await fetch(url + 'api/me', {
        credentials: 'include'
      })
      if (res.ok) {
        user.value = await res.json()
      } else {
        user.value = null
      }
    } catch (err) {
      console.error("Error while fetching user:", err)
      user.value = null
    } finally {
      isInitialized.value = true
    }
  }

  async function login(username: string, password: string) {
    console.log(url)
    try {
      const res = await fetch(url + 'api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password })
      })
      if (!res.ok) {
        user.value = null
        throw new Error("Invalid credentials")
      } else {
        user.value = await res.json()
      }
    } catch (err) {
      console.error(err)
    }
    await fetchUser()
  }

  async function logout() {
    await fetch("api/logout", {
      method: 'POST',
      credentials: 'include'
    })
    user.value = null
  }

  return { user, isAuthenticated, isInitialized, fetchUser, login, logout }
})
