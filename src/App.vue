<script setup lang="ts">
// Vue RouterからRouterLinkとRouterViewをインポートします
import { RouterLink, RouterView } from 'vue-router'
// グローバルストアをインポートします
import { useGlobalStore } from './stores/globalStore'

const globalStore = useGlobalStore()
// script setupの終わりです
</script>

<template>
  <!-- Bootstrapのナビゲーションバーを使用します -->
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
    <!-- コンテナで幅を調整します -->
    <div class="container">
      <!-- ブランド名（ロゴ代わり）です -->
      <a class="navbar-brand" href="#">Vue3 TS Sample</a>
      <!-- ハンバーガーメニューボタン（モバイル用）です -->
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <!-- メニュー項目です -->
      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav">
          <!-- 入力画面へのリンクです -->
          <li class="nav-item">
            <RouterLink class="nav-link" to="/">入力画面</RouterLink>
          </li>
          <!-- 完了画面へのリンクです（デバッグ用） -->
          <li class="nav-item">
            <RouterLink class="nav-link" to="/success">完了画面</RouterLink>
          </li>
          <!-- 管理者のみ表示されるメニューです -->
          <li class="nav-item" v-if="globalStore.isAdmin">
            <RouterLink class="nav-link" to="/users">ユーザ一覧</RouterLink>
          </li>
        </ul>
      </div>
    <!-- divの終わりです -->
    </div>
  <!-- navの終わりです -->
  </nav>
  <!-- メインコンテンツの表示エリアです -->
  <div class="container">
    <RouterView />
  <!-- divの終わりです -->
  </div>
<!-- templateの終わりです -->
</template>

<style>
/* グローバルスタイルの調整が必要な場合はここに記述します */
</style>
