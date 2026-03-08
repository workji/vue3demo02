import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useGlobalStore = defineStore('global', () => {
  const userName = ref<string>('Guest')
  const isAdmin = ref<boolean>(false)

  function login(name: string) {
    userName.value = name
    if (name === 'admin') {
      isAdmin.value = true
    } else {
      isAdmin.value = false
    }
  }

  return { userName, isAdmin, login }
})