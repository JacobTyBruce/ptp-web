<script setup lang="ts">
import { useAuthStore } from '@uahpikes/shared'

const auth = useAuthStore()
</script>

<template>
  <main>
    <h1>Dashboard</h1>
    <p>Welcome back, {{ auth.user?.firstName }}</p>
  </main>
</template>
