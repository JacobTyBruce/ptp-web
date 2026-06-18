<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, useApi } from '@uahpikes/shared'
import type { ApiResponse, User } from '@uahpikes/shared'

const router = useRouter()
const auth = useAuthStore()
const api = useApi()

const email = ref('')
const password = ref('')

async function login() {
  const result = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', {
    email: email.value,
    password: password.value,
  })
  if (result) {
    auth.setSession(result.data.user, result.data.token)
    router.push({ name: 'dashboard' })
  }
}
</script>

<template>
  <main>
    <h1>Actives Login</h1>
    <form @submit.prevent="login">
      <div>
        <label for="email">Email</label>
        <input id="email" v-model="email" type="email" required autocomplete="email" />
      </div>
      <div>
        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
        />
      </div>
      <p v-if="api.error.value">{{ api.error.value }}</p>
      <button type="submit" :disabled="api.loading.value">
        {{ api.loading.value ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>
  </main>
</template>
