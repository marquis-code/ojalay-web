<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next';
</script>

<template>
  <div class="auth-theme grid min-h-dvh bg-[#10241C] text-[#10241C] lg:h-dvh lg:grid-cols-[1.05fr_1fr] lg:overflow-hidden">
    <section class="relative hidden overflow-hidden bg-[#10241C] p-10 text-[#FBF6EC] lg:flex lg:h-full lg:flex-col lg:justify-between lg:overflow-hidden xl:p-14">
      <div class="absolute -right-28 top-24 h-80 w-80 rounded-full border border-[#FBF6EC]/10" />
      <div class="absolute -right-10 top-44 h-44 w-44 rounded-full border border-[#F26A2E]/30" />
      <div class="absolute bottom-32 left-16 h-3 w-3 rounded-full bg-[#F26A2E]" />
      <div class="relative">
        <NuxtLink to="/" aria-label="Ojaly home"><LogoMark dark size="lg" /></NuxtLink>
      </div>
      <div class="relative max-w-xl">
        <p class="text-sm text-[#FBF6EC]/60">For every service business</p>
        <h1 class="mt-5 font-landing-display text-5xl font-light leading-[1.02] tracking-[-0.03em] xl:text-6xl">Run the work you love. Leave the admin to Ojaly.</h1>
        <p class="mt-6 max-w-md text-base leading-relaxed text-[#FBF6EC]/70">Bookings, payments, receipts, customer records and a WhatsApp bot that keeps your books. One calm place for the business behind the work.</p>
        <div class="mt-10 grid gap-3 text-sm text-[#FBF6EC]/75">
          <p class="flex items-center gap-3"><span class="h-1.5 w-1.5 rounded-full bg-[#F26A2E]" /> Payment-first bookings and receipts</p>
          <p class="flex items-center gap-3"><span class="h-1.5 w-1.5 rounded-full bg-[#F26A2E]" /> Debts and expenses logged from WhatsApp</p>
          <p class="flex items-center gap-3"><span class="h-1.5 w-1.5 rounded-full bg-[#F26A2E]" /> Customer history that brings people back</p>
        </div>
      </div>
      <p class="relative text-xs text-[#FBF6EC]/45">Lagos first. Built for service businesses.</p>
    </section>

    <section class="auth-form-panel flex min-h-dvh flex-col bg-[#FBF6EC] text-[#10241C] lg:h-full lg:min-h-0 lg:overflow-y-auto">
      <div class="sticky top-0 z-20 flex items-center justify-between border-b border-[#10241C]/10 bg-[#FBF6EC]/90 px-5 py-4 backdrop-blur-md sm:px-7">
        <NuxtLink to="/" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#10241C]/65 transition hover:text-[#10241C]"><ArrowLeft class="h-4 w-4" /> Home</NuxtLink>
        <div class="lg:hidden"><LogoMark /></div>
      </div>
      <div class="flex flex-1 items-center justify-center px-7 py-10">
        <div class="w-full max-w-[430px]"><slot /></div>
      </div>
      <p class="px-7 pb-7 text-center text-xs text-[#10241C]/45">By continuing you agree to Ojaly's fair-use terms. Your data belongs to you.</p>
    </section>
  </div>
</template>
