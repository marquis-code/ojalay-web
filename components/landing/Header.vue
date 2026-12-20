<script setup lang="ts">
const auth = useAuthStore();
</script>

<template>
  <header class="oj-header">
    <div class="oj-shell oj-header-inner">
      <NuxtLink to="/" aria-label="Ojaly home">
        <LogoMark dark />
      </NuxtLink>
      <nav class="oj-header-nav" aria-label="Home page navigation">
        <NuxtLink to="/marketplace">Find a service</NuxtLink>
        <a href="#journey">How it works</a>
        <a href="#ledger">WhatsApp bot</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <div class="oj-header-actions">
        <NuxtLink :to="auth.isAuthenticated ? '/app' : '/login'" class="oj-header-signin hidden sm:inline">{{ auth.isAuthenticated ? 'Dashboard' : 'Sign in' }}</NuxtLink>
        <NuxtLink :to="auth.isAuthenticated ? '/app' : '/register'" class="oj-btn oj-btn-primary">Set up your service</NuxtLink>
      </div>
    </div>
  </header>
</template>
