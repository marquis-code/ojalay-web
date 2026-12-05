<script setup lang="ts">
import { Check, Clock3, MapPin, Users } from 'lucide-vue-next';
definePageMeta({ layout: false });
useSeoMeta({ title: 'Crew check-in', robots: 'noindex,nofollow' });
const route = useRoute();
const token = computed(() => String(route.params.token));
const date = ref(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
const config = useRuntimeConfig();
const { data, error, refresh } = await useAsyncData(`crew-${token.value}`, () => $fetch<any>(`${config.public.apiBase}/crew/${token.value}`, { params: { date: date.value } }), { watch: [date] });
if (error.value || !data.value) throw createError({ statusCode: 404, statusMessage: 'Crew link not found', fatal: true });
const busy = ref('');
const toast = useToast();
const partner = reactive<Record<string, string>>({});
const note = reactive<Record<string, string>>({});
async function checkin(job: any) {
  busy.value = job.id;
  try {
    await $fetch(`${config.public.apiBase}/crew/${token.value}/checkin`, { method: 'POST', body: { bookingId: job.id, partnerProviderId: partner[job.id] || undefined, note: note[job.id] || '' } });
    toast.success('Check-in submitted. Your manager will review it.');
    await refresh();
  } catch (err) { toast.error((err as Error).message); }
  finally { busy.value = ''; }
}
</script>

<template>
  <div class="min-h-dvh bg-[#FBF7EF] px-4 py-6 text-ink sm:py-10">
    <div class="mx-auto max-w-lg">
      <div class="flex items-center justify-between"><div><p class="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-600">CREW CHECK-IN</p><h1 class="mt-1 font-display text-2xl font-bold">{{ data?.business?.name || 'Your team' }}</h1></div><div class="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 font-bold text-white">{{ data?.provider?.name?.slice(0, 2).toUpperCase() }}</div></div>
      <p class="mt-2 text-sm text-muted">Hi {{ data?.provider?.name }}. Confirm the jobs you worked and add your co-worker if you shared the job.</p>
      <input v-model="date" type="date" class="mt-4 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm" aria-label="Work date">
      <div v-if="!data?.jobs?.length" class="mt-6 rounded-2xl border border-line bg-white p-6 text-center"><p class="text-sm font-bold">No jobs assigned to you on this date.</p><p class="mt-1 text-xs text-muted">Try another date or contact your manager.</p></div>
      <div v-else class="mt-4 space-y-3">
        <article v-for="job in data.jobs" :key="job.id" class="rounded-2xl border border-line bg-white p-4">
          <div class="flex items-start justify-between gap-2"><div><p class="font-bold">{{ job.serviceName }}</p><p class="mt-0.5 text-[11px] text-muted">{{ job.bookingNumber }} · {{ job.customerName }}</p></div><span class="rounded-full px-2 py-1 text-[9px] font-bold" :class="job.checkin?.status === 'approved' ? 'bg-success/10 text-success' : job.checkin ? 'bg-warning/10 text-warning' : 'bg-raised text-muted'">{{ job.checkin?.status || 'not checked in' }}</span></div>
          <div class="mt-2 flex flex-wrap gap-2 text-[11px] text-muted"><span class="inline-flex items-center gap-1"><Clock3 class="h-3.5 w-3.5" />{{ new Date(job.startAt).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' }) }}</span><span v-if="job.location" class="inline-flex items-center gap-1"><MapPin class="h-3.5 w-3.5" />{{ job.location }}</span><span v-if="job.roomNumber">Room {{ job.roomNumber }}</span></div>
          <p v-if="job.quantity > 1" class="mt-1 text-[11px] font-semibold text-brand-600">{{ job.quantity }} {{ (job.quantityLabel || 'units').toLowerCase() }}</p>
          <div v-if="!job.checkin" class="mt-3 space-y-2"><BaseInput v-model="note[job.id]" label="Note (optional)" placeholder="e.g. Worked with someone not listed" /><BaseButton class="w-full" :loading="busy === job.id" @click="checkin(job)"><Check class="h-4 w-4" /> I worked this job</BaseButton></div>
          <div v-else class="mt-3 rounded-xl bg-raised/50 p-3 text-[11px] text-muted">Submitted{{ job.checkin.partnerProviderName ? ` with ${job.checkin.partnerProviderName}` : '' }}. Your manager can review it in Ojaly.</div>
        </article>
      </div>
      <p class="mt-6 text-center text-[10px] text-muted">Powered by <a href="https://ojaly.org" class="font-bold text-brand-600">Ojaly</a></p>
    </div>
  </div>
</template>
