<script setup lang="ts">
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
const held = ref(false);
const words = ['Salons', 'Laundry', 'Repairs', 'Cleaning', 'Tutoring', 'Photography', 'Events', 'Wellness'];
</script>

<template>
  <section ref="sectionRef" class="oj-category-band" :class="{ 'oj-paused': paused || held }" aria-label="Service categories" @mouseenter="held = true" @mouseleave="held = false" @touchstart.passive="held = true" @touchend.passive="held = false" @touchcancel.passive="held = false">
    <div class="oj-category-track oj-loop" aria-hidden="true">
      <template v-for="copy in 2" :key="copy">
        <span v-for="word in words" :key="`${copy}-${word}`" class="oj-category-word">{{ word }}</span>
      </template>
    </div>
  </section>
</template>
