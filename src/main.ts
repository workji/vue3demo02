// Vueアプリケーションを作成する関数をインポートします
import { createApp } from 'vue'
// Pinia（状態管理ライブラリ）を作成する関数をインポートします
import { createPinia } from 'pinia'

// ルートコンポーネント（App.vue）をインポートします
import App from './App.vue'
// ルーター設定（router/index.ts）をインポートします
import router from './router'

// BootstrapのCSSファイルをインポートします（スタイル適用のため）
import 'bootstrap/dist/css/bootstrap.min.css'
// BootstrapのJavaScriptファイルをインポートします（ドロップダウンなどの動作用）
import 'bootstrap'

// アプリケーションのインスタンスを作成します
const app = createApp(App)

// Piniaのインスタンスを作成し、アプリに登録します
app.use(createPinia())
// ルーターをアプリに登録します
app.use(router)

// アプリをHTML内のid="app"の要素にマウント（描画）します
app.mount('#app')
