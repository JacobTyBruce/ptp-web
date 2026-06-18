<script setup lang="ts">
import { useAuthStore } from '@uahpikes/shared'

const auth = useAuthStore()
</script>

<template>
  <main>
    <h1>Profile</h1>
    <p>{{ auth.user?.firstName }} {{ auth.user?.lastName }}</p>
    <p v-if="auth.user?.graduationYear">Class of {{ auth.user.graduationYear }}</p>
  </main>
</template>
