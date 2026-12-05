<script setup lang="ts">
import { ArrowUpRight, Mail, MessageCircle, Phone, Plus, Search, Users } from 'lucide-vue-next';
import { formatNaira } from '~/utils/money';
import { formatDate } from '~/utils/date';
import { prettyPhone, whatsappLink } from '~/utils/phone';
definePageMeta({ layout: 'app' });
useSeoMeta({ title: 'Customers' });
const toast = useToast();
const { items, meta, loading, saving, filters, load, create } = useCustomers();
const createOpen = ref(false);
const form = reactive({ name: '', phone: '', email: '', address: '', notes: '' });
let timer: ReturnType<typeof setTimeout> | null = null;
watch(() => filters.search, () => { if (timer) clearTimeout(timer); timer = setTimeout(() => load(), 300); });
watch(() => filters.filter, () => { filters.page = 1; load(); });
async function save() {
  if (!form.name.trim() || !form.phone.trim()) { toast.error('Name and phone are required.'); return; }
  try { await create(form); toast.success('Customer added.'); createOpen.value = false; Object.assign(form, { name: '', phone: '', email: '', address: '', notes: '' }); await load(); }
  catch (error) { toast.error((error as Error).message); }
}
onMounted(load);
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Customers" subtitle="The people who buy from you — and the money between you." eyebrow="Relationships">
      <template #actions><BaseButton @click="createOpen = true"><Plus class="h-4 w-4" /> Add customer</BaseButton></template>
    </PageHeader>
    <div class="grid gap-3 sm:grid-cols-3">
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Customers</p><p class="mt-1 font-display text-2xl font-bold">{{ meta.total }}</p></div>
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Owing</p><p class="mt-1 font-display text-2xl font-bold text-warning">{{ meta.owing }}</p></div>
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Outstanding</p><p class="mt-1 font-display text-2xl font-bold">{{ formatNaira(meta.totalOutstandingKobo) }}</p></div>
    </div>
    <div class="flex flex-col gap-2 sm:flex-row">
      <div class="relative flex-1"><Search class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" /><input v-model="filters.search" type="search" placeholder="Search name, phone or tag…" class="input-base pl-11" aria-label="Search customers"></div>
      <BaseSelect v-model="filters.filter" :options="[{ value: 'all', label: 'Everyone' }, { value: 'owing', label: 'Owing' }, { value: 'paid', label: 'No balance' }]" aria-label="Filter" class="!w-40" />
    </div>
    <div v-if="loading" class="space-y-2"><div v-for="i in 6" :key="i" class="skeleton h-16 rounded-xl" /></div>
    <BaseEmptyState v-else-if="!items.length" title="No customers yet" message="Add a customer once. Every sale, debt and reminder follows them." action-label="Add your first customer" @action="createOpen = true"><template #icon><Users class="h-9 w-9" /></template></BaseEmptyState>
    <div v-else class="overflow-hidden rounded-2xl border border-line bg-surface">
      <div class="hidden grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_110px_100px_90px_120px_110px] items-center gap-3 border-b border-line bg-raised/30 px-4 py-3 text-[9px] font-bold uppercase tracking-[0.14em] text-muted lg:grid">
        <span>Customer</span><span>Contact</span><span>Spent</span><span>Owed</span><span>Purchases</span><span>Last purchase</span><span class="text-right">Actions</span>
      </div>
      <div class="divide-y divide-line">
        <div v-for="customer in items" :key="customer.id" class="grid gap-2 px-4 py-3.5 transition hover:bg-raised/30 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1.15fr)_110px_100px_90px_120px_110px] lg:items-center lg:gap-3">
          <div class="flex min-w-0 items-center gap-3">
            <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-[11px] font-bold text-forest-900">{{ customer.name.split(' ').map((w) => w[0]).slice(0, 2).join('') }}</div>
            <div class="min-w-0"><NuxtLink :to="`/app/customers/${customer.id}`" class="block truncate text-sm font-bold hover:underline">{{ customer.name }}</NuxtLink><span class="mt-0.5 inline-flex lg:hidden"><BaseBadge :variant="customer.outstandingKobo > 0 ? 'warning' : 'success'">{{ customer.outstandingKobo > 0 ? 'Owing' : 'Clear' }}</BaseBadge></span></div>
            <span class="ml-auto hidden lg:inline-flex"><BaseBadge :variant="customer.outstandingKobo > 0 ? 'warning' : 'success'">{{ customer.outstandingKobo > 0 ? 'Owing' : 'Clear' }}</BaseBadge></span>
          </div>
          <div class="min-w-0 pl-12 lg:pl-0"><p class="truncate text-[11px] font-semibold">{{ prettyPhone(customer.phone) }}</p><p class="truncate text-[10px] text-muted">{{ customer.email || 'No email' }}</p></div>
          <div class="flex items-center justify-between gap-2 pl-12 lg:block lg:pl-0"><span class="text-[9px] font-bold uppercase tracking-wider text-muted lg:hidden">Spent</span><span class="text-xs font-bold">{{ formatNaira(customer.totalSpentKobo) }}</span></div>
          <div class="flex items-center justify-between gap-2 pl-12 lg:block lg:pl-0"><span class="text-[9px] font-bold uppercase tracking-wider text-muted lg:hidden">Owed</span><span class="text-xs font-bold" :class="customer.outstandingKobo ? 'text-warning' : 'text-muted'">{{ formatNaira(customer.outstandingKobo) }}</span></div>
          <div class="flex items-center justify-between gap-2 pl-12 lg:block lg:pl-0"><span class="text-[9px] font-bold uppercase tracking-wider text-muted lg:hidden">Purchases</span><span class="text-[11px] font-semibold">{{ customer.orderCount }}</span></div>
          <div class="flex items-center justify-between gap-2 pl-12 lg:block lg:pl-0"><span class="text-[9px] font-bold uppercase tracking-wider text-muted lg:hidden">Last</span><span class="text-[10px] text-muted">{{ customer.lastPurchaseAt ? formatDate(customer.lastPurchaseAt) : '—' }}</span></div>
          <div class="flex items-center justify-end gap-1 border-t border-line pt-2 lg:border-0 lg:pt-0">
            <a :href="whatsappLink(customer.phone, `Hi ${customer.name.split(' ')[0]}, thanks for shopping with us!`)" target="_blank" rel="noopener" class="flex h-8 w-8 items-center justify-center rounded-lg text-success hover:bg-raised" aria-label="WhatsApp customer"><MessageCircle class="h-3.5 w-3.5" /></a>
            <a v-if="customer.email" :href="`mailto:${customer.email}`" class="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-raised" aria-label="Email customer"><Mail class="h-3.5 w-3.5" /></a>
            <NuxtLink :to="`/app/customers/${customer.id}`" class="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-raised" aria-label="Customer history"><ArrowUpRight class="h-3.5 w-3.5" /></NuxtLink>
          </div>
        </div>
      </div>
    </div>
    <div v-if="meta.pages > 1" class="flex justify-center gap-2"><BaseButton size="sm" variant="outline" :disabled="filters.page <= 1" @click="filters.page--; load()">Previous</BaseButton><span class="flex items-center text-xs text-muted">Page {{ filters.page }} of {{ meta.pages }}</span><BaseButton size="sm" variant="outline" :disabled="filters.page >= meta.pages" @click="filters.page++; load()">Next</BaseButton></div>

    <BaseModal v-model:open="createOpen" title="Add a customer">
      <div class="grid gap-3 sm:grid-cols-2"><BaseInput v-model="form.name" label="Name" required /><BaseInput v-model="form.phone" label="Phone" inputmode="tel" required /><BaseInput v-model="form.email" label="Email" type="email" /><BaseInput v-model="form.address" label="Address" /><div class="sm:col-span-2"><BaseTextarea v-model="form.notes" label="Notes" :rows="2" /></div></div>
      <div class="mt-5 flex justify-end gap-2"><BaseButton variant="ghost" @click="createOpen = false">Cancel</BaseButton><BaseButton :loading="saving" @click="save">Save customer</BaseButton></div>
    </BaseModal>
  </div>
</template>
