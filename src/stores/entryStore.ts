import { ref } from 'vue'
import { defineStore } from 'pinia'

export interface EntryFormData {
  name: string;
  age: number | null;
  gender: string;
  department: string;
  interests: string[];
  agreed: boolean;
  password: string;
  confirmPassword: string;
}

export const useEntryStore = defineStore('entry', () => {
  const formData = ref<EntryFormData>({
    name: '',
    age: null,
    gender: 'unknown',
    department: '',
    interests: [],
    agreed: false,
    password: '',
    confirmPassword: ''
  })
  
  // 登録済みユーザのリスト
  const users = ref<EntryFormData[]>([])

  function resetForm() {
    formData.value.name = ''
    formData.value.age = null
    formData.value.gender = 'unknown'
    formData.value.department = ''
    formData.value.interests = []
    formData.value.agreed = false
    formData.value.password = ''
    formData.value.confirmPassword = ''
  }
  
  // 現在のフォームデータをユーザリストに登録する関数
  function registerUser() {
    // オブジェクトのコピーを作成して配列に追加します
    users.value.push({ ...formData.value })
  }

  return { formData, users, resetForm, registerUser }
})