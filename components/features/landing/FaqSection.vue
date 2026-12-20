<script setup lang="ts">
import { Plus } from 'lucide-vue-next';
const faqs = [
  { q: 'What is Ojaly?', a: 'Ojaly is the operating system for service businesses. It gives a business one place to get found, take bookings, collect payments, keep customer records and manage the team. Every transaction becomes a customer, receipt, review and record.' },
  { q: 'Who is it for?', a: 'Every service business: salons, barbers, laundry, cleaning, repairs, tutors, photographers, events, wellness and professional services. Campus is where we started — not the limit. Product sellers can still use Ojaly, but services are the focus.' },
  { q: 'How do I know the businesses are real?', a: 'A business must be reviewed by the Ojaly team before it appears. Verified listings show a badge, reviews only come from completed appointments, and every payment gets a receipt.' },
  { q: 'How does payment work?', a: 'Ojaly uses payment-first booking: the appointment is only created after payment is confirmed. Payments run through Paystack; Ojaly records the deposit, receipt, balance and customer. Direct bank transfer verification is also supported.' },
  { q: 'I already sell on WhatsApp. Why use Ojaly?', a: 'Keep WhatsApp for conversation. Use Ojaly for discovery, real availability, deposits, receipts and records. Send the link in WhatsApp instead of typing prices and times forever.' },
  { q: 'Do I need the WhatsApp API?', a: 'No. Ojaly works with shareable WhatsApp links, email and SMS fallback. WhatsApp automation is optional. Cloud API review will never block you from booking or getting paid.' },
  { q: 'What if a day is fully booked?', a: 'Join the waitlist. If a customer cancels or reschedules, Ojaly offers the opening to waiting customers by email and WhatsApp.' },
  { q: 'Can I reschedule or cancel?', a: 'Yes. Every booking has a private management link. Reschedule or cancel within the business policy window; deposits and cancellation rules are shown upfront.' },
  { q: 'Is it free?', a: 'Customers browse and book for free. Every business gets a full 30-day free trial with no card required. After the month, choose a monthly or yearly plan to continue using Ojaly.' },
  { q: 'Where is Ojaly available?', a: 'Lagos first, expanding across Nigeria. Ojaly is for every service business — salon, laundry, repair, cleaning, tutoring, events and more. Any trusted service provider can apply.' },
];
const open = ref<number | null>(0);
</script>

<template>
  <section id="faq" class="border-b border-line bg-surface py-16 sm:py-24">
    <div class="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="eyebrow">Questions</p>
        <h2 class="mt-3 font-display text-4xl font-bold tracking-[-0.04em]">Ask us anything.</h2>
        <p class="mt-3 text-sm leading-relaxed text-muted">Straight answers, no jargon. Still unsure? Message us on WhatsApp and a human will reply.</p>
        <a href="https://wa.me/2348000000000" target="_blank" rel="noopener" class="mt-5 inline-flex items-center gap-2 rounded-2xl bg-forest-900 px-4 py-3 text-sm font-bold text-white">Chat with a human →</a>
      </div>
      <div class="divide-y divide-line rounded-3xl border border-line bg-canvas px-5 sm:px-7">
        <div v-for="(faq, index) in faqs" :key="faq.q" class="py-1">
          <button type="button" class="flex min-h-[64px] w-full items-center justify-between gap-4 py-4 text-left" :aria-expanded="open === index" @click="open = open === index ? null : index">
            <span class="text-sm font-bold sm:text-[15px]">{{ faq.q }}</span>
            <Plus class="h-5 w-5 shrink-0 text-brand-500 transition duration-300" :class="open === index ? 'rotate-45' : ''" />
          </button>
          <div class="grid transition-all duration-300" :class="open === index ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'">
            <p class="overflow-hidden text-[13px] leading-relaxed text-muted">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
