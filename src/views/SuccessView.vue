<script setup lang="ts">
// ルーターを使用するためのフックをインポートします
import { useRouter } from 'vue-router'
// 業務データストアをインポートします
import { useEntryStore } from '../stores/entryStore'

// ルーターインスタンスを取得します
const router = useRouter()
// 業務データストアインスタンスを取得します
const entryStore = useEntryStore()

// トップへ戻るボタンの処理です
const handleBack = () => {
  // フォームデータをリセットします
  entryStore.resetForm()
  // 入力画面（トップ）へ遷移します
  router.push({ name: 'entry' })
// 関数の終わりです
}
// script setupの終わりです
</script>

<template>
  <!-- 中央寄せのためのコンテナ設定です -->
  <div class="row justify-content-center">
    <div class="col-md-8">
      <!-- カードコンポーネントです -->
      <div class="card text-center shadow-sm">
        <!-- カードのボディです -->
        <div class="card-body">
          <!-- 成功アイコン（Bootstrap Iconsがない場合は文字で代用） -->
          <h1 class="display-4 text-success mb-4">登録完了</h1>
          
          <p class="lead">以下の内容で登録を受け付けました。</p>
          
          <!-- 登録内容のリスト表示です -->
          <ul class="list-group list-group-flush text-start mb-4">
            <li class="list-group-item">
              <strong>お名前:</strong> {{ entryStore.formData.name }}
            </li>
            <li class="list-group-item">
              <strong>部署コード:</strong> {{ entryStore.formData.department }}
            </li>
            <li class="list-group-item">
              <strong>性別:</strong> {{ entryStore.formData.gender }}
            </li>
          </ul>

          <!-- 戻るボタンです -->
          <button @click="handleBack" class="btn btn-primary">新しいユーザーを登録する</button>
        <!-- divの終わりです -->
        </div>
      <!-- divの終わりです -->
      </div>
    <!-- divの終わりです -->
    </div>
  <!-- divの終わりです -->
  </div>
<!-- templateの終わりです -->
</template>

<style scoped>
/* Bootstrapを使用しているため、追加のCSSは不要です */
</style>
