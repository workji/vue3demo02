<script setup lang="ts">
// ルーターを使用するためのフックをインポートします
import { useRouter } from 'vue-router'
// リアクティブな変数を作るrefをインポートします
import { ref } from 'vue'
// 作成した業務データストアをインポートします
import { useEntryStore } from '../stores/entryStore'
// 作成したグローバルストアをインポートします
import { useGlobalStore } from '../stores/globalStore'
// 作成したバリデーション機能をインポートします
import useValidation from '../composables/useValidation'

// ルーターインスタンスを取得します
const router = useRouter()
// 業務データストアインスタンスを取得します
const entryStore = useEntryStore()
// グローバルストアインスタンスを取得します
const globalStore = useGlobalStore()

// バリデーション機能から必要なものを取り出します
const { errors, validateRequired, validateRange, validateMatch, clearErrors } = useValidation()

// 業務ロジックエラー用の変数を定義します。型はstringです
const businessError = ref<string>('')

// フォーム送信時の処理関数です
const handleSubmit = async () => {
  // エラー情報をクリアします
  clearErrors()
  // 業務エラーをクリアします
  businessError.value = ''
  
  // バリデーション結果フラグです
  let isValid = true

  // --- 単項目チェック ---
  
  // 名前の必須チェック
  if (!validateRequired('name', entryStore.formData.name, 'お名前')) isValid = false
  
  // 年齢の範囲チェック（0〜120）
  if (!validateRange('age', entryStore.formData.age, 0, 120, '年齢')) isValid = false
  
  // 部署の必須チェック
  if (!validateRequired('department', entryStore.formData.department, '部署')) isValid = false

  // --- 相関チェック ---

  // パスワードが入力されている場合
  if (entryStore.formData.password) {
    // 確認用パスワードとの一致チェック
    if (!validateMatch('confirmPassword', entryStore.formData.password, entryStore.formData.confirmPassword, 'パスワード')) {
      isValid = false
    // if文の終わりです
    }
  // パスワードが入力されていない場合
  } else {
    // パスワード自体の必須チェック
    if (!validateRequired('password', entryStore.formData.password, 'パスワード')) isValid = false
  // if文の終わりです
  }

  // 利用規約の同意チェック
  if (!entryStore.formData.agreed) {
    // エラーメッセージを手動で設定します
    errors.value.agreed = '利用規約への同意が必要です。'
    // フラグをfalseにします
    isValid = false
  // if文の終わりです
  }

  // バリデーションエラーがあれば処理を中断します
  if (!isValid) return

  // --- 業務ロジックチェック（非同期） ---
  
  try {
    // サーバー通信をシミュレート（1秒待機）します
    await new Promise(resolve => setTimeout(resolve, 1000))

    // 特定の名前（error）が入力された場合は業務エラーとします
    if (entryStore.formData.name === 'error') {
      // 業務エラーメッセージを設定します
      businessError.value = 'この名前は既に使用されているため登録できません。'
      // 処理を中断します
      return
    // if文の終わりです
    }
    
    // ユーザリストに登録します
    entryStore.registerUser()

    // --- 画面遷移 ---
    
    // 成功画面へ遷移します
    router.push({ name: 'success' })

  // エラーハンドリングです
  } catch (e) {
    // システムエラーメッセージを表示します
    businessError.value = 'システムエラーが発生しました。'
  // try-catchの終わりです
  }
// 関数の終わりです
}
// script setupの終わりです
</script>

<template>
  <!-- Bootstrapのカードコンポーネントを使用します -->
  <div class="card shadow-sm">
    <!-- カードのヘッダー部分です -->
    <div class="card-header bg-primary text-white">
      <h2 class="h5 mb-0">ユーザー登録フォーム</h2>
    <!-- divの終わりです -->
    </div>
    
    <!-- カードのボディ部分です -->
    <div class="card-body">
      
      <!-- ユーザー情報の表示エリアです -->
      <div class="alert alert-info d-flex justify-content-between align-items-center">
        <!-- ログインユーザー名を表示します -->
        <span>
          ログイン中: <strong>{{ globalStore.userName }}</strong>
          <!-- 管理者フラグがtrueの場合のみ表示されるバッジ -->
          <span v-if="globalStore.isAdmin" class="badge bg-danger ms-2">管理者権限あり</span>
        </span>
        <!-- ユーザー切り替えボタンです -->
        <button v-if="!globalStore.isAdmin" @click="globalStore.login('admin')" type="button" class="btn btn-sm btn-outline-primary">
          管理者としてログイン
        </button>
        <button v-else @click="globalStore.login('Guest')" type="button" class="btn btn-sm btn-outline-secondary">
          Guestに戻る
        </button>
      <!-- divの終わりです -->
      </div>

      <!-- フォームエリアです。送信時にhandleSubmitを実行します -->
      <form @submit.prevent="handleSubmit">
        
        <!-- 1. テキスト入力（名前） -->
        <div class="mb-3">
          <label class="form-label">お名前 <span class="badge bg-danger">必須</span></label>
          <!-- form-controlクラスでBootstrapのデザインを適用します -->
          <input type="text" class="form-control" :class="{ 'is-invalid': errors.name }" v-model="entryStore.formData.name" placeholder="山田 太郎" />
          <!-- エラーメッセージを表示します -->
          <div class="invalid-feedback">{{ errors.name }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 2. 数値入力（年齢） -->
        <div class="mb-3">
          <label class="form-label">年齢 (0-120)</label>
          <input type="number" class="form-control" :class="{ 'is-invalid': errors.age }" v-model="entryStore.formData.age" />
          <div class="invalid-feedback">{{ errors.age }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 3. ラジオボタン（性別） -->
        <div class="mb-3">
          <label class="form-label d-block">性別</label>
          <!-- インライン表示のラジオボタンです -->
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" value="male" v-model="entryStore.formData.gender" id="genderMale">
            <label class="form-check-label" for="genderMale">男性</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" value="female" v-model="entryStore.formData.gender" id="genderFemale">
            <label class="form-check-label" for="genderFemale">女性</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="radio" value="unknown" v-model="entryStore.formData.gender" id="genderUnknown">
            <label class="form-check-label" for="genderUnknown">その他</label>
          </div>
        <!-- divの終わりです -->
        </div>

        <!-- 4. セレクトボックス（部署） -->
        <div class="mb-3">
          <label class="form-label">部署</label>
          <!-- form-selectクラスを使用します -->
          <select class="form-select" :class="{ 'is-invalid': errors.department }" v-model="entryStore.formData.department">
            <option value="">選択してください</option>
            <option value="dev">開発部</option>
            <option value="sales">営業部</option>
            <option value="hr">人事部</option>
          </select>
          <div class="invalid-feedback">{{ errors.department }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 5. チェックボックス複数（興味） -->
        <div class="mb-3">
          <label class="form-label d-block">興味のある技術</label>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="checkbox" value="vue" v-model="entryStore.formData.interests" id="techVue">
            <label class="form-check-label" for="techVue">Vue.js</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="checkbox" value="react" v-model="entryStore.formData.interests" id="techReact">
            <label class="form-check-label" for="techReact">React</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input" type="checkbox" value="angular" v-model="entryStore.formData.interests" id="techAngular">
            <label class="form-check-label" for="techAngular">Angular</label>
          </div>
        <!-- divの終わりです -->
        </div>

        <!-- 6. パスワード（相関チェック用） -->
        <div class="mb-3">
          <label class="form-label">パスワード</label>
          <input type="password" class="form-control" :class="{ 'is-invalid': errors.password }" v-model="entryStore.formData.password" />
          <div class="invalid-feedback">{{ errors.password }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 7. パスワード確認（相関チェック用） -->
        <div class="mb-3">
          <label class="form-label">パスワード(確認)</label>
          <input type="password" class="form-control" :class="{ 'is-invalid': errors.confirmPassword }" v-model="entryStore.formData.confirmPassword" />
          <div class="invalid-feedback">{{ errors.confirmPassword }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 8. チェックボックス単体（規約同意） -->
        <div class="mb-3 form-check">
          <input type="checkbox" class="form-check-input" :class="{ 'is-invalid': errors.agreed }" v-model="entryStore.formData.agreed" id="agreedCheck" />
          <label class="form-check-label" for="agreedCheck">利用規約に同意する</label>
          <div class="invalid-feedback">{{ errors.agreed }}</div>
        <!-- divの終わりです -->
        </div>

        <!-- 業務ロジックエラー表示エリア -->
        <div v-if="businessError" class="alert alert-danger" role="alert">
          {{ businessError }}
        <!-- divの終わりです -->
        </div>

        <!-- 送信ボタン -->
        <div class="d-grid gap-2">
          <button type="submit" class="btn btn-success btn-lg">登録する</button>
        <!-- divの終わりです -->
        </div>
      <!-- formの終わりです -->
      </form>
    <!-- divの終わりです -->
    </div>
  <!-- divの終わりです -->
  </div>
<!-- templateの終わりです -->
</template>

<style scoped>
/* Bootstrapを使用しているため、追加のCSSは最小限で済みます */
</style>
