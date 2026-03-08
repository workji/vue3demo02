<script setup lang="ts">
// 業務データストアをインポートします
import { useEntryStore } from '../stores/entryStore'

// 業務データストアインスタンスを取得します
const entryStore = useEntryStore()
</script>

<template>
  <!-- Bootstrapのカードコンポーネントを使用します -->
  <div class="card shadow-sm">
    <!-- カードのヘッダー部分です -->
    <div class="card-header bg-primary text-white">
      <h2 class="h5 mb-0">登録ユーザ一覧 (管理者限定)</h2>
    <!-- divの終わりです -->
    </div>
    
    <!-- カードのボディ部分です -->
    <div class="card-body">
      
      <!-- ユーザがいない場合のメッセージ -->
      <div v-if="entryStore.users.length === 0" class="alert alert-warning">
        登録されたユーザはいません。
      </div>

      <!-- ユーザ一覧テーブル -->
      <table v-else class="table table-striped table-hover">
        <thead>
          <tr>
            <th>No.</th>
            <th>お名前</th>
            <th>年齢</th>
            <th>性別</th>
            <th>部署</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in entryStore.users" :key="index">
            <td>{{ index + 1 }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.age }}</td>
            <td>{{ user.gender }}</td>
            <td>{{ user.department }}</td>
          </tr>
        </tbody>
      </table>

    <!-- divの終わりです -->
    </div>
  <!-- divの終わりです -->
  </div>
</template>