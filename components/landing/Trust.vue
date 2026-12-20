<script setup lang="ts">
import { Check } from 'lucide-vue-next';
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
const checks = reactive({ location: false, services: false, reviewed: false });
const count = computed(() => [checks.location, checks.services, checks.reviewed].filter(Boolean).length);
const allDone = computed(() => count.value === 3);
function reset() { checks.location = false; checks.services = false; checks.reviewed = false; }
</script>

<template>
  <section id="trust" ref="sectionRef" class="oj-section oj-peach-section" :class="{ 'oj-paused': paused }">
    <div class="oj-shell oj-trust-grid">
      <div class="min-w-0">
        <h2 class="oj-section-title oj-reveal">Trust comes before the first message.</h2>
        <p class="oj-lead mt-6 text-green/70">The Ojaly team reviews every business before it appears. Tap each step to see how a badge is earned.</p>
        <div class="oj-check-list">
          <label class="oj-check" :class="{ 'oj-checked': checks.location }"><input v-model="checks.location" type="checkbox"><span class="oj-check-tick"><Check class="h-3.5 w-3.5" /></span><span>Location added</span></label>
          <label class="oj-check" :class="{ 'oj-checked': checks.services }"><input v-model="checks.services" type="checkbox"><span class="oj-check-tick"><Check class="h-3.5 w-3.5" /></span><span>Services and prices listed</span></label>
          <label class="oj-check" :class="{ 'oj-checked': checks.reviewed }"><input v-model="checks.reviewed" type="checkbox"><span class="oj-check-tick"><Check class="h-3.5 w-3.5" /></span><span>Reviewed by the Ojaly team</span></label>
        </div>
        <button v-if="count > 0" type="button" class="oj-btn oj-btn-link oj-reset" @click="reset">Reset</button>
        <p class="oj-trust-note">A badge is earned, not bought. Every payment still gets a receipt.</p>
      </div>
      <div class="flex justify-center">
        <div class="oj-seal-wrap">
          <svg class="oj-seal-ring oj-loop" viewBox="0 0 280 280" aria-hidden="true">
            <defs><path id="oj-seal-path" d="M140,140 m-112,0 a112,112 0 1,1 224,0 a112,112 0 1,1 -224,0" /></defs>
            <text><textPath href="#oj-seal-path" startOffset="0">VERIFIED ON OJALY • VERIFIED ON OJALY • VERIFIED ON OJALY • </textPath></text>
          </svg>
          <div class="oj-seal-center" :class="{ 'oj-verified': allDone }" aria-live="polite">
            <strong>{{ allDone ? 'Verified' : 'Not yet' }}</strong>
            <span>{{ count }} of 3 done</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
