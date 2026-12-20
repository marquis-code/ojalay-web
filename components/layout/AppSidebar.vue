<script setup lang="ts">
import type { Component } from 'vue';
import {
  ArrowUpRight, Banknote, BarChart3, Boxes, Clock3, MessageCircle, Building2, CalendarDays, CalendarRange, CircleDollarSign, CircleHelp, Gift, Globe2, LayoutDashboard,
  MessageSquare, Package, QrCode, Scissors, Store, Settings, ShoppingBag, Sparkles, Star, Ticket, Users, UserRoundCog, WalletCards, X, ReceiptText,
} from 'lucide-vue-next';

defineProps<{ open: boolean }>();
const emit = defineEmits<{ close: [] }>();
const route = useRoute();
const businessStore = useBusinessStore();
const auth = useAuthStore();

type Mode = 'products' | 'services' | 'hybrid';
interface NavLink { to: string; label: string; icon: Component; exact?: boolean; ownerOnly?: boolean; modes?: Mode[] }
const groups: Array<{ label: string; links: NavLink[] }> = [
  {
    label: 'Run it',
    links: [
      { to: '/app', label: 'Overview', icon: LayoutDashboard, exact: true },
      { to: '/app/bookings', label: 'Appointments', icon: CalendarDays, modes: ['services', 'hybrid'] },
      { to: '/app/bookings/all', label: 'All bookings', icon: CalendarRange, modes: ['services', 'hybrid'] },
      { to: '/app/bookings/settings', label: 'Availability', icon: Clock3, modes: ['services', 'hybrid'] },
      { to: '/app/messages', label: 'Booking messages', icon: MessageCircle },
      { to: '/app/inquiries', label: 'Inquiries', icon: MessageSquare },
      { to: '/app/requests', label: 'Custom requests', icon: MessageSquare, modes: ['services', 'hybrid'] },
      { to: '/app/orders', label: 'Orders', icon: ShoppingBag, modes: ['products', 'hybrid'] },
      { to: '/app/sales', label: 'Sales', icon: CircleDollarSign, modes: ['products', 'hybrid'] },
      { to: '/app/services', label: 'Services', icon: Scissors, modes: ['services', 'hybrid'] },
      { to: '/app/packages', label: 'Packages', icon: Ticket, modes: ['services', 'hybrid'] },
      { to: '/app/products', label: 'Products', icon: Package, modes: ['products', 'hybrid'] },
      { to: '/app/stock', label: 'Stock', icon: Boxes, modes: ['products', 'hybrid'] },
    ],
  },
  {
    label: 'Money & people',
    links: [
      { to: '/app/customers', label: 'Customers', icon: Users },
      { to: '/app/team', label: 'Team & schedules', icon: UserRoundCog, modes: ['services', 'hybrid'] },
      { to: '/app/payroll', label: 'Payroll', icon: Banknote, modes: ['services', 'hybrid'] },
      { to: '/app/debts', label: 'Debts', icon: WalletCards },
      { to: '/app/expenses', label: 'Expenses', icon: ReceiptText },
      { to: '/app/payouts', label: 'Payouts & withdrawals', icon: Banknote, ownerOnly: true },
      { to: '/app/reports', label: 'Reports', icon: BarChart3 },
      { to: '/app/earnings', label: 'Earnings & withdrawals', icon: Banknote },
      { to: '/app/report-card', label: 'Weekly report card', icon: Sparkles },
      { to: '/app/reviews', label: 'Reviews', icon: Star, modes: ['services', 'hybrid'] },
    ],
  },
  {
    label: 'Grow',
    links: [
      { to: '/app/website', label: 'My website', icon: Globe2 },
      { to: '/app/share', label: 'Share my shop', icon: QrCode },
      { to: '/app/marketplace', label: 'Marketplace', icon: Store },
      { to: '/app/affiliates', label: 'Refer & earn', icon: Gift, ownerOnly: true },
      { to: '/app/help', label: 'Help center', icon: CircleHelp },
      { to: '/app/settings', label: 'Settings', icon: Settings },
    ],
  },
];
const mode = computed<Mode>(() => businessStore.business?.businessMode || 'products');
const isVisible = (link: NavLink) => !link.modes || link.modes.includes(mode.value);
const visibleLinks = computed(() => groups.flatMap((group) => group.links).filter((link) => (!link.ownerOnly || auth.isOwner) && isVisible(link)));
const activeTo = computed(() => {
  const path = route.path;
  return visibleLinks.value
    .filter((link) => link.exact ? path === link.to : path === link.to || path.startsWith(`${link.to}/`))
    .sort((a, b) => b.to.length - a.to.length)[0]?.to || '';
});
const isActive = (to: string, _exact = false) => activeTo.value === to;
const trialDays = computed(() => businessStore.trialDaysLeft);
</script>

<template>
  <div v-if="open" class="fixed inset-0 z-40 bg-forest-900/50 backdrop-blur-sm lg:hidden" @click="emit('close')" />
  <aside class="fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[#FBF6EC]/10 bg-[#10241C] text-[#FBF6EC] transition-transform duration-300 lg:translate-x-0" :class="open ? 'translate-x-0' : '-translate-x-full'">
    <div class="flex h-[72px] items-center justify-between px-5">
      <NuxtLink to="/app" aria-label="Ojaly dashboard"><LogoMark dark /></NuxtLink>
      <button class="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10 lg:hidden" aria-label="Close menu" @click="emit('close')"><X class="h-5 w-5" /></button>
    </div>

    <div class="mx-3 mb-4 rounded-2xl border border-white/10 bg-white/5 p-3">
      <div class="flex items-center gap-2.5">
        <UserAvatar :name="businessStore.business?.name" :src="businessStore.business?.logoUrl" size="sm" />
        <div class="min-w-0 flex-1">
          <p class="truncate text-[13px] font-bold">{{ businessStore.business?.name || 'Your business' }}</p>
          <p class="text-[10px] font-semibold text-[#FBF6EC]/50">{{ businessStore.plan?.name || 'Loading' }} plan</p>
        </div>
        <BadgeTrial v-if="businessStore.isTrial" :days="trialDays" />
      </div>
    </div>

    <nav class="flex-1 overflow-y-auto px-3 pb-4" aria-label="Dashboard">
      <div v-for="group in groups" :key="group.label" class="mb-4">
        <p class="mb-1.5 px-3 text-[10px] font-medium text-[#FBF6EC]/40">{{ group.label }}</p>
        <NuxtLink
          v-for="link in group.links"
          v-show="(!link.ownerOnly || auth.isOwner) && isVisible(link)"
          :key="link.to"
          :to="link.to"
          class="group flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[13px] font-semibold transition"
          :class="isActive(link.to, link.exact) ? 'bg-[#FBF6EC] text-[#10241C]' : 'text-[#FBF6EC]/60 hover:bg-white/10 hover:text-[#FBF6EC]'"
          @click="emit('close')"
        >
          <component :is="link.icon" class="h-[18px] w-[18px]" :class="isActive(link.to, link.exact) ? 'text-[#F26A2E]' : 'text-[#FBF6EC]/40 group-hover:text-[#FBF6EC]'" />
          {{ link.label }}
        </NuxtLink>
      </div>
    </nav>

    <div class="m-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-white" data-tour="storefront">
      <div class="mb-2 flex items-center gap-2 text-[11px] font-medium text-[#FBF6EC]/40"><Building2 class="h-3.5 w-3.5" /> Your storefront</div>
      <p class="truncate text-xs text-[#FBF6EC]/80">{{ businessStore.storefrontUrls?.path ? `ojaly.org${businessStore.storefrontUrls.path}` : 'Publish your website' }}</p>
      <NuxtLink :to="businessStore.business?.storefrontPublished ? `/s/${businessStore.business?.slug}` : '/app/website'" target="_blank" class="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#F26A2E] hover:text-[#FBF6EC]">
        {{ businessStore.business?.storefrontPublished ? 'View live site' : 'Finish setup' }} <ArrowUpRight class="h-3.5 w-3.5" />
      </NuxtLink>
    </div>
  </aside>
</template>
