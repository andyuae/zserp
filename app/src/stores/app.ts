import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore(
  'app',
  () => {
    const site = ref('阿联酋站')
    const week = ref(26)
    return { site, week }
  },
  {
    persist: {
      key: 'zserp-app',
      pick: ['site', 'week'],
    },
  },
)
