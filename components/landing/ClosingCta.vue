<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next';
const auth = useAuthStore();
</script>

<template>
  <section id="start" class="oj-section oj-closing">
    <div class="oj-shell">
      <h2 class="oj-closing-title oj-reveal">Be found. Be booked. Be trusted.</h2>
      <div class="mt-10 flex flex-wrap gap-3">
        <NuxtLink :to="auth.isAuthenticated ? '/app' : '/register'" class="oj-btn oj-btn-primary">Set up your business free <ArrowRight class="h-4 w-4" /></NuxtLink>
        <NuxtLink to="/marketplace" class="oj-btn oj-btn-ghost">Find a service</NuxtLink>
      </div>
      <div class="oj-footer-line">
        <div>
          <p>© 2026 Erranders Company Limited. Ojaly is a product of Erranders.</p>
          <a href="mailto:hello@ojaly.org" class="mt-2 inline-block text-cream/60 hover:text-cream">hello@ojaly.org</a>
        </div>
        <div class="oj-footer-links">
          <a href="https://wa.me/2348052854256" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          <a href="https://www.instagram.com/ojalyhq" target="_blank" rel="noopener noreferrer">Instagram</a>
          <NuxtLink to="/login">Sign in</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
