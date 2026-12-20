<script setup lang="ts">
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
  link: [{ rel: 'canonical', href: 'https://ojaly.org' }, { rel: 'preload', as: 'image', href: '/images/business/just-steam-it-logo.jpg', fetchpriority: 'high' }],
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
definePageMeta({ layout: 'default' });
</script>

<template>
  <div>
    <PlatformPromoBar />
    <LandingHero />
    <FeaturedBusinesses />
    <SupportChatWidget />
    <PainPoints />
    <HowItWorks />
    <FeatureGrid />
    <PricingSection />
    <FaqSection />
    <FinalCta />
  </div>
</template>
