<script setup lang="ts">
import { ArrowRight, Check } from 'lucide-vue-next';
import ChatBubbles from '~/components/landing/ChatBubbles.vue';

type Audience = 'business' | 'customer';
const auth = useAuthStore();
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
const audience = ref<Audience>('business');
const businessButton = ref<HTMLButtonElement | null>(null);
const customerButton = ref<HTMLButtonElement | null>(null);

const copy = computed(() => audience.value === 'business'
  ? {
      title: 'Look as good as the work you do.',
      lead: 'A booking link, deposits, receipts and a WhatsApp bot that keeps your books. Every client leaves with a great experience.',
      primary: 'Start free for 30 days',
      secondary: 'See how it feels',
      secondaryHref: '#journey',
    }
  : {
      title: 'Book someone you can trust.',
      lead: 'Verified Lagos businesses, real availability, secure payment and a receipt. Free for you.',
      primary: 'Find a service',
      secondary: 'How we verify',
      secondaryHref: '#trust',
    });

const primaryLink = computed(() => audience.value === 'customer'
  ? '/marketplace'
  : (auth.isAuthenticated ? '/app' : '/register'));

async function choose(next: Audience) {
  audience.value = next;
  await nextTick();
  (next === 'business' ? businessButton.value : customerButton.value)?.focus();
}

function onAudienceKeydown(event: KeyboardEvent) {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
  event.preventDefault();
  const next: Audience = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? 'business' : 'customer';
  void choose(next);
}
</script>

<template>
  <section id="top" ref="sectionRef" class="oj-hero-section oj-section" :class="{ 'oj-paused': paused }">
    <div class="oj-shell oj-hero-grid">
      <div class="oj-hero-copy">
        <div class="oj-audience" role="radiogroup" aria-label="Choose your experience" @keydown="onAudienceKeydown">
          <button ref="businessButton" type="button" role="radio" :aria-checked="audience === 'business'" :tabindex="audience === 'business' ? 0 : -1" @click="choose('business')">I run a business</button>
          <button ref="customerButton" type="button" role="radio" :aria-checked="audience === 'customer'" :tabindex="audience === 'customer' ? 0 : -1" @click="choose('customer')">I need a service</button>
        </div>

        <Transition name="oj-copy" mode="out-in">
          <div :key="audience" aria-live="polite">
            <h1 class="oj-hero-title mt-8 max-w-[620px]">{{ copy.title }}</h1>
            <p class="oj-lead mt-6 text-cream/75">{{ copy.lead }}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink :to="primaryLink" class="oj-btn oj-btn-primary">{{ copy.primary }} <ArrowRight class="h-4 w-4" /></NuxtLink>
              <a :href="copy.secondaryHref" class="oj-btn oj-btn-ghost">{{ copy.secondary }}</a>
            </div>
          </div>
        </Transition>

        <div class="oj-trust-points">
          <span><Check class="h-4 w-4" /> 30 days free</span>
          <span><Check class="h-4 w-4" /> No card needed</span>
          <span><Check class="h-4 w-4" /> Business WhatsApp</span>
        </div>
        <p class="oj-hero-note">One place for bookings, payments, receipts and the records behind them. Built for service businesses across Lagos.</p>
      </div>

      <div class="oj-hero-visual">
        <div class="oj-hero-ring oj-loop" aria-hidden="true"><span class="oj-hero-ring-dot" /></div>
        <div class="oj-phone">
          <div class="oj-phone-top">
            <p class="flex items-center text-sm font-medium"><span class="oj-phone-dot" />WhatsApp</p>
            <p class="text-xs text-cream/50">Ojaly bot</p>
          </div>
          <div class="oj-phone-bubbles">
            <ChatBubbles />
          </div>
        </div>
        <p class="sr-only">Example WhatsApp conversation: debt Chioma 5000 braids. Saved. Chioma owes you ₦5,000. Expense 3500 hair extensions. Saved. ₦3,500 added to expenses.</p>
      </div>
    </div>
  </section>
</template>
