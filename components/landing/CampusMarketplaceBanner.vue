<script setup lang="ts">
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-vue-next';
</script>

<template>
  <section class="border-y border-line bg-forest-900 px-4 py-10 text-white sm:px-6">
    <div class="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div class="max-w-2xl">
        <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-accent"><Sparkles class="h-3 w-3" /> For every service business</span>
        <h2 class="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">Book trusted local service businesses in Lagos.</h2>
        <p class="mt-1 text-sm leading-relaxed text-white/60">Beauty, laundry, repairs, cleaning, tutoring, events, wellness and professional services — find a trusted provider, book a time and pay securely.</p>
      </div>
      <div class="flex flex-wrap gap-2"><NuxtLink to="/marketplace" class="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-bold text-white">Find a service <ArrowRight class="h-4 w-4" /></NuxtLink><NuxtLink to="/register" class="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white"><ShieldCheck class="h-4 w-4" /> Set up your business</NuxtLink></div>
    </div>
  </section>
</template>
