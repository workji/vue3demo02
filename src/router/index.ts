import { createRouter, createWebHistory } from 'vue-router'
import EntryForm from '../views/EntryForm.vue'
import { useEntryStore } from '../stores/entryStore'
import { useGlobalStore } from '../stores/globalStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'entry',
      component: EntryForm
    },
    {
      path: '/success',
      name: 'success',
      component: () => import('../views/SuccessView.vue'),
      beforeEnter: (to, from, next) => {
        const entryStore = useEntryStore()
        if (!entryStore.formData.name) {
          alert('不正な遷移です。入力画面に戻ります。')
          next({ name: 'entry' })
        } else {
          next()
        }
      }
    },
    {
      path: '/users',
      name: 'users',
      component: () => import('../views/UserList.vue'),
      // 管理者権限チェックのガード
      beforeEnter: (to, from, next) => {
        const globalStore = useGlobalStore()
        if (globalStore.isAdmin) {
          next()
        } else {
          alert('この画面は管理者のみアクセス可能です。')
          next({ name: 'entry' })
        }
      }
    }
  ]
})

export default router