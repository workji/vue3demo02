import { ref } from 'vue'

type ErrorMap = Record<string, string>;

export default function useValidation() {
  const errors = ref<ErrorMap>({})

  const validateRequired = (field: string, value: any, label: string): boolean => {
    if (!value || value === '') {
      errors.value[field] = `${label}は必須入力です。`
      return false
    }
    return true
  }

  const validateRange = (field: string, value: number | null, min: number, max: number, label: string): boolean => {
    if (value !== null && (value < min || value > max)) {
      errors.value[field] = `${label}は${min}から${max}の間で入力してください。`
      return false
    }
    return true
  }

  const validateMatch = (field: string, value1: any, value2: any, label: string): boolean => {
    if (value1 !== value2) {
      errors.value[field] = `${label}が一致しません。`
      return false
    }
    return true
  }

  const clearErrors = () => {
    errors.value = {}
  }

  return { errors, validateRequired, validateRange, validateMatch, clearErrors }
}