import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isInitialized = ref(false)

  const isAuthenticated = computed(() => user.value !== null)

  //Sync the store with the HttpOnly when the ap starts

  async function fetchUser(): Promise<void> {
    try {
      const res = await fetch('api/me', { //Change the path, maybe?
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

  async function login(username : string, password : string): Promise<void> {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify({username, password})
    })
    if (!res.ok) {
      throw new Error("Invalid credentials")
    }
    await fetchUser()
  }

  async function logout() : Promise<void> {
    await fetch('api/logout', {
      method: 'POST',
      credentials: 'include'
    })
    user.value = null
  }

  return {user, isAuthenticated, fetchUser, login, logout}
})
