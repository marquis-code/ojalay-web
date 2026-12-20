<script setup lang="ts">
/// Sample entries for the landing page demo only. These are not real customer or financial records.
type Kind = 'debt' | 'expense';
type Entry = { type: Kind; name: string; amount: string };
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
const held = ref(false);
const kind = ref<Kind>('debt');
const flash = ref<Kind | null>(null);
let flashTimer: ReturnType<typeof setTimeout> | null = null;

const entries: Entry[] = [
  { type: 'debt', name: 'Chioma', amount: '₦5,000' },
  { type: 'expense', name: 'Extensions', amount: '₦3,500' },
  { type: 'debt', name: 'Tola', amount: '₦2,000' },
  { type: 'expense', name: 'Transport', amount: '₦1,200' },
  { type: 'debt', name: 'Ngozi', amount: '₦7,500' },
  { type: 'expense', name: 'Data', amount: '₦2,000' },
];
const chat = computed(() => kind.value === 'debt'
  ? [{ out: true, text: 'debt Chioma 5000 braids' }, { out: false, text: 'Saved. Chioma owes you ₦5,000.' }]
  : [{ out: true, text: 'expense 3500 hair extensions' }, { out: false, text: 'Saved. ₦3,500 added to expenses.' }]);

function choose(next: Kind) {
  kind.value = next;
  flash.value = next;
  if (flashTimer) clearTimeout(flashTimer);
  flashTimer = setTimeout(() => { flash.value = null; }, 800);
}
onBeforeUnmount(() => { if (flashTimer) clearTimeout(flashTimer); });
</script>

<template>
  <section id="ledger" ref="sectionRef" class="oj-section oj-ledger-section" :class="{ 'oj-paused': paused || held }">
    <div class="oj-shell oj-ledger-grid">
      <div class="oj-ledger-copy">
        <h2 class="oj-section-title oj-reveal">Never forget what you're owed.</h2>
        <p class="oj-lead mt-6 text-cream/70">Connect your business WhatsApp. Send a short message and Ojaly logs it on your dashboard. Pick one to see it work.</p>
        <div class="oj-chips" role="group" aria-label="Choose a message type">
          <button type="button" class="oj-chip" :aria-pressed="kind === 'debt'" @click="choose('debt')">debt</button>
          <button type="button" class="oj-chip" :aria-pressed="kind === 'expense'" @click="choose('expense')">expense</button>
        </div>
        <div class="oj-ledger-chat" aria-live="polite">
          <div :key="kind" class="min-h-[148px]">
            <span class="oj-ledger-bubble oj-ledger-bubble-out">{{ chat[0].text }}</span>
            <br>
            <span class="oj-ledger-bubble oj-ledger-bubble-in">{{ chat[1].text }}</span>
          </div>
        </div>
      </div>

      <div class="oj-dashboard" @mouseenter="held = true" @mouseleave="held = false" @touchstart.passive="held = true" @touchend.passive="held = false" @touchcancel.passive="held = false">
        <div class="oj-dashboard-head">Dashboard</div>
        <div class="oj-ledger-window">
          <div class="oj-ledger-track oj-loop">
            <template v-for="copy in 2" :key="copy">
              <div v-for="entry in entries" :key="`${copy}-${entry.type}-${entry.name}`" class="oj-ledger-row" :class="{ 'oj-flash': flash === entry.type }" :aria-hidden="copy === 2">
                <span>{{ entry.type === 'debt' ? 'Debt' : 'Expense' }} · {{ entry.name }}</span>
                <strong>{{ entry.amount }}</strong>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
    <div class="oj-shell"><p class="oj-ledger-note">Sample dashboard entries for illustration. Your real entries stay private to your business.</p></div>
  </section>
</template>
