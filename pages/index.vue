<script setup lang="ts">
import OjHeader from '~/components/landing/Header.vue';
import OjHero from '~/components/landing/Hero.vue';
import OjCategoryBand from '~/components/landing/CategoryBand.vue';
import OjJourney from '~/components/landing/Journey.vue';
import OjLedger from '~/components/landing/Ledger.vue';
import OjTrust from '~/components/landing/Trust.vue';
import OjPricing from '~/components/landing/Pricing.vue';
import OjFaq from '~/components/landing/Faq.vue';
import OjClosingCta from '~/components/landing/ClosingCta.vue';

useSeoMeta({
  title: 'Ojaly — the operating system for service businesses',
  description: 'Get found, get booked and get paid. Ojaly gives every service business a professional booking link, payment-first checkout, customer records, team pay and one clear view of the money.',
  ogTitle: 'Ojaly — the operating system for service businesses',
  ogDescription: 'Get found, get booked and get paid. One system for every service business.',
  ogType: 'website',
  ogUrl: 'https://ojaly.org',
  twitterCard: 'summary_large_image',
});
useHead({
  link: [{ rel: 'canonical', href: 'https://ojaly.org' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Ojaly',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: 'Operating system for service businesses: get found, take paid bookings, keep customer records, manage a team and see the money.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'NGN' },
    }),
  }],
});
definePageMeta({ layout: false });
</script>

<template>
  <div class="oj-landing">
    <OjHeader />
    <main>
      <OjHero />
      <OjCategoryBand />
      <OjJourney />
      <OjLedger />
      <OjTrust />
      <OjPricing />
      <OjFaq />
      <OjClosingCta />
    </main>
  </div>
</template>
