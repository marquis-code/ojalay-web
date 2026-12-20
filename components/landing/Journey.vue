<script setup lang="ts">
type Moment = 'found' | 'booked' | 'paid' | 'remembered';
const tabs: { key: Moment; label: string; title: string; lead: string; rows: { label: string; value: string }[]; footer: string }[] = [
  {
    key: 'found', label: 'Found',
    title: 'A customer searches. You show up verified.',
    lead: 'They see your services, prices and open slots before they send a single message.',
    rows: [{ label: "Ada's Braids", value: 'Verified' }, { label: 'Services', value: 'Knotless braids from ₦5,000' }, { label: 'Open', value: 'Saturday' }],
    footer: 'Next free slot: 3:00pm',
  },
  {
    key: 'booked', label: 'Booked',
    title: 'They pick a real slot and pay a deposit.',
    lead: 'The slot is held the moment payment is confirmed. No back and forth, no wasted trips.',
    rows: [{ label: 'Slot', value: 'Saturday, 3:00pm' }, { label: 'Deposit', value: '₦5,000' }, { label: 'Paid with', value: 'Paystack' }],
    footer: 'Booking confirmed',
  },
  {
    key: 'paid', label: 'Paid',
    title: 'The job ends. The receipt sends itself.',
    lead: 'Your customer gets proof of payment and a chance to leave a review. You get paid.',
    rows: [{ label: 'Receipt', value: 'Sent' }, { label: 'Review', value: 'Requested' }, { label: 'Rebook link', value: 'Sent' }],
    footer: 'You got paid',
  },
  {
    key: 'remembered', label: 'Remembered',
    title: 'Their details are saved. They come back.',
    lead: 'Bookings, payments and notes live in one place. The next visit takes one tap.',
    rows: [{ label: 'Chioma', value: 'On file' }, { label: 'History', value: 'Bookings, payments, notes' }, { label: 'Reminders', value: 'Scheduled' }],
    footer: 'Rebook in one tap',
  },
];
const active = ref<Moment>('found');
const tablistRef = ref<HTMLDivElement | null>(null);
const activeIndex = computed(() => tabs.findIndex((tab) => tab.key === active.value));
const activeTab = computed(() => tabs[activeIndex.value] ?? tabs[0]);

function select(index: number, focus = true) {
  const next = tabs[(index + tabs.length) % tabs.length];
  active.value = next.key;
  if (focus) void nextTick(() => tablistRef.value?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[((index % tabs.length) + tabs.length) % tabs.length]?.focus());
}

function onTabKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'ArrowRight') { event.preventDefault(); select(index + 1); }
  else if (event.key === 'ArrowLeft') { event.preventDefault(); select(index - 1); }
  else if (event.key === 'Home') { event.preventDefault(); select(0); }
  else if (event.key === 'End') { event.preventDefault(); select(tabs.length - 1); }
}

function next() { select(activeIndex.value + 1, false); }
</script>

<template>
  <section id="journey" class="oj-section oj-light-section">
    <div class="oj-shell">
      <div class="min-w-0">
        <h2 id="journey-title" class="oj-section-title oj-reveal">One appointment. Four moments done right.</h2>
        <div ref="tablistRef" class="oj-tabs" role="tablist" aria-labelledby="journey-title">
          <button v-for="(tab, index) in tabs" :id="`journey-tab-${tab.key}`" :key="tab.key" type="button" role="tab" class="oj-tab" :aria-selected="active === tab.key" :aria-controls="`journey-panel-${tab.key}`" :tabindex="active === tab.key ? 0 : -1" @click="select(index)" @keydown="onTabKeydown($event, index)">{{ tab.label }}</button>
        </div>
        <Transition name="oj-journey-fade" mode="out-in">
          <div :id="`journey-panel-${activeTab.key}`" :key="activeTab.key" role="tabpanel" class="oj-journey-panel" :aria-labelledby="`journey-tab-${activeTab.key}`">
            <div class="min-w-0">
              <h3>{{ activeTab.title }}</h3>
              <p>{{ activeTab.lead }}</p>
              <button type="button" class="oj-btn oj-btn-link oj-journey-next" @click="next">{{ activeIndex === tabs.length - 1 ? 'Start over' : 'Next' }}</button>
            </div>
            <div :key="activeTab.key" class="oj-scene">
              <div v-for="row in activeTab.rows" :key="row.label" class="oj-scene-row">
                <span>{{ row.label }}</span>
                <span class="text-right">{{ row.value }}</span>
              </div>
              <div class="oj-scene-row oj-scene-footer"><span>{{ activeTab.footer }}</span></div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
