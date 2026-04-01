import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import { onApiError } from './api/client'
import { fetchCsrf } from './api/csrf'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Toast)

// global toast handler
import { useToast } from 'vue-toastification'

const toast = useToast()
toast.error("Błąd logowania")

onApiError((msg) => {
  toast.error(msg)
})


async function bootstrap() {
  await fetchCsrf()
  app.mount('#app')
}

bootstrap()




