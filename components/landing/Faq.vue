<script setup lang="ts">
const sectionRef = ref<HTMLElement | null>(null);
const paused = useLandingPause(sectionRef);
const listRef = ref<HTMLElement | null>(null);
const faqs = [
  { q: 'What is Ojaly?', a: 'One place to get found, take bookings, collect payments, track debts and expenses, and keep customer records.' },
  { q: 'I already sell on WhatsApp. Why use Ojaly?', a: 'Ojaly keeps bookings, payments, debts and customer records together, so you stop scrolling chats to find them. WhatsApp stays your main channel.' },
  { q: 'How does payment work?', a: 'Clients pay a deposit through Paystack when they book. They get a receipt straight away.' },
  { q: 'How do I know the businesses are real?', a: 'The Ojaly team reviews each business before it appears on the marketplace.' },
  { q: 'Is it free?', a: 'Customers never pay. Businesses get 30 days free, then plans start from ₦2,500 a month.' },
  { q: 'Where is Ojaly available?', a: 'Lagos first.' },
];
function onToggle(event: Event) {
  const opened = event.target as HTMLDetailsElement;
  if (!opened.open || !listRef.value) return;
  listRef.value.querySelectorAll<HTMLDetailsElement>('details').forEach((item) => {
    if (item !== opened) item.open = false;
  });
}
</script>

<template>
  <section id="faq" ref="sectionRef" class="oj-section oj-light-section" :class="{ 'oj-paused': paused }">
    <div class="oj-shell">
      <div ref="listRef" class="oj-faq-list">
        <details v-for="(item, index) in faqs" :key="item.q" class="oj-faq-item" name="faq" :open="index === 0" @toggle="onToggle">
          <summary class="oj-faq-summary">
            <span>{{ item.q }}</span>
            <span class="oj-faq-plus" aria-hidden="true" />
          </summary>
          <div class="oj-faq-answer">{{ item.a }}</div>
        </details>
      </div>
      <a href="https://wa.me/2348052854256" target="_blank" rel="noopener noreferrer" class="oj-btn oj-btn-primary oj-faq-chat">Chat with a human</a>
    </div>
  </section>
</template>
