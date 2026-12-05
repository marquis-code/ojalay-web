<script setup lang="ts">
import { Check, Clock3, Users, X } from 'lucide-vue-next';
import { crewApi, type CrewCheckinView } from '~/api/factories/crewApi';
definePageMeta({ layout: 'app' });
useSeoMeta({ title: 'Crew check-ins' });
const toast = useToast();
const date = ref(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
const items = ref<CrewCheckinView[]>([]);
const loading = ref(false);
const busy = ref('');
async function load() { loading.value = true; try { items.value = await crewApi.listForDate(date.value); } catch (error) { toast.error((error as Error).message); } finally { loading.value = false; } }
async function update(item: CrewCheckinView, status: 'approved' | 'rejected') { busy.value = item.id; try { await crewApi.setStatus(item.id, status); toast.success(status === 'approved' ? 'Check-in approved.' : 'Check-in rejected.'); await load(); } catch (error) { toast.error((error as Error).message); } finally { busy.value = ''; } }
watch(date, load); onMounted(load);
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Crew check-ins" subtitle="Workers confirm the jobs they worked. Review before settling pay." eyebrow="People">
      <template #actions><BaseDatePicker v-model="date" aria-label="Crew check-in date" /><NuxtLink to="/app/payroll" class="inline-flex min-h-[38px] items-center rounded-xl bg-ink px-3 text-xs font-bold text-canvas">Settle crew</NuxtLink></template>
    </PageHeader>
    <div class="card p-4"><p class="text-xs text-muted">Share each worker's check-in link from Team & schedules → [worker] → Worker check-in link. They confirm jobs on their phone; you approve here. Before settling, each worker needs per-service pay and bank details. <NuxtLink to="/app/team" class="font-bold text-brand-600">Set up team pay →</NuxtLink></p></div>
    <div v-if="loading" class="space-y-2"><div v-for="i in 3" :key="i" class="skeleton h-20 rounded-2xl" /></div>
    <div v-else-if="items.length" class="space-y-2">
      <article v-for="item in items" :key="item.id" class="card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-start gap-3"><div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Users class="h-4 w-4" /></div><div><p class="text-sm font-bold">{{ item.providerName }} · {{ item.bookingNumber }}</p><p class="mt-0.5 text-[11px] text-muted">{{ item.partnerProviderName ? `Worked with ${item.partnerProviderName}` : 'Worked alone' }}<span v-if="item.note"> · {{ item.note }}</span></p><p class="mt-0.5 inline-flex items-center gap-1 text-[10px] text-muted"><Clock3 class="h-3 w-3" />{{ new Date(item.createdAt).toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) }}</p></div></div>
        <div class="flex items-center gap-2"><span class="rounded-full px-2 py-1 text-[9px] font-bold capitalize" :class="item.status === 'approved' ? 'bg-success/10 text-success' : item.status === 'rejected' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'">{{ item.status }}</span><BaseButton v-if="item.status === 'pending'" size="sm" :loading="busy === item.id" @click="update(item, 'approved')"><Check class="h-3.5 w-3.5" /> Approve</BaseButton><BaseButton v-if="item.status === 'pending'" size="sm" variant="ghost" class="!text-danger" :loading="busy === item.id" @click="update(item, 'rejected')"><X class="h-3.5 w-3.5" /> Reject</BaseButton></div>
      </article>
    </div>
    <BaseEmptyState v-else title="No check-ins for this date" message="Workers who use their check-in link will appear here." />
  </div>
</template>
