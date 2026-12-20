<script setup lang="ts">
const auth = useAuthStore();
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
type PlanKey = 'customer' | 'business' | 'team';
type Plan = { key: PlanKey; title: string; price: string; sub: string; features: string[]; cta: string; to: string };
const plans = computed<Plan[]>(() => [
  { key: 'customer', title: 'Customer', price: 'Free', sub: 'For people booking services', features: ['Find verified businesses', 'Book and pay securely', 'Receipts and rebooking'], cta: 'Browse the marketplace', to: '/marketplace' },
  { key: 'business', title: 'Business', price: '30 days free', sub: 'Then from ₦2,500 a month', features: ['WhatsApp debt and expense tracking', 'Live slots and deposits', 'Reviews, packages, reminders', '0% fee on clients you bring yourself'], cta: 'Start my free month', to: auth.isAuthenticated ? '/app' : '/register' },
  { key: 'team', title: 'Growing team', price: 'After month one', sub: 'For growing teams', features: ['Extra staff seats', 'Exports and reporting', 'Stock and multi-service tools'], cta: 'Start free', to: auth.isAuthenticated ? '/app' : '/register' },
]);
const plan = ref<PlanKey>('business');
const groupRef = ref<HTMLElement | null>(null);
const selected = computed(() => plans.value.find((item) => item.key === plan.value) ?? plans.value[1]);

function select(index: number) {
  const next = plans.value[(index + plans.value.length) % plans.value.length];
  plan.value = next.key;
  void nextTick(() => groupRef.value?.querySelectorAll<HTMLInputElement>('input[type="radio"]')[(index + plans.value.length) % plans.value.length]?.focus());
}
function onPlanKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); select(index + 1); }
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); select(index - 1); }
}
</script>

<template>
  <section id="pricing" ref="sectionRef" class="oj-section" :class="{ 'oj-paused': paused }">
    <div class="oj-shell">
      <h2 class="oj-section-title oj-reveal">Choose how you want to play.</h2>
      <p class="oj-lead mt-6 text-cream/70">No card needed to start. After 30 days, pick a plan and keep every record.</p>
      <div ref="groupRef" class="oj-pricing-grid mt-12" role="radiogroup" aria-label="Choose a plan">
        <label v-for="(item, index) in plans" :key="item.key" class="oj-plan" :class="{ 'oj-plan-pulse': item.key === 'business' }" :data-selected="plan === item.key">
          <input type="radio" name="landing-plan" :value="item.key" :checked="plan === item.key" @change="plan = item.key" @keydown="onPlanKeydown($event, index)">
          <span class="oj-plan-title">{{ item.title }}</span>
          <span class="oj-plan-price">{{ item.price }}</span>
          <span v-if="item.sub" class="oj-plan-sub">{{ item.sub }}</span>
          <ul class="oj-plan-list">
            <li v-for="feature in item.features" :key="feature">{{ feature }}</li>
          </ul>
        </label>
      </div>
      <Transition name="oj-plan-swap" mode="out-in">
        <NuxtLink :key="selected.key" :to="selected.to" class="oj-btn oj-btn-primary oj-plan-action">{{ selected.cta }}</NuxtLink>
      </Transition>
      <p class="oj-pricing-note">Customers never pay. Businesses get 30 days free, then plans start from ₦2,500 a month.</p>
    </div>
  </section>
</template>
