<script setup lang="ts">
import { ArrowUpRight, Banknote, CalendarDays, CheckCircle2, Clock3, EyeOff, Loader2, Pencil, Plus, Scissors, Trash2, UserRoundCog } from 'lucide-vue-next';
import { businessesApi } from '~/api/factories/businessesApi';
import type { Provider } from '~/types';
definePageMeta({ layout: 'app' });
useSeoMeta({ title: 'Team & schedules' });

const toast = useToast();
const { items, loading, load, create, update, remove, removePermanently } = useProviders();
const open = ref(false);
const saving = ref(false);
const editing = ref<Provider | null>(null);
const removing = ref<Provider | null>(null);
const deleting = ref<Provider | null>(null);
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const banks = ref<{ name: string; code: string }[]>([]);
const banksLoading = ref(false);
const resolvingAccount = ref(false);
const accountError = ref('');
const bankOptions = computed(() => {
  const options = banks.value.map((bank) => ({ value: bank.code, label: bank.name }));
  if (form.bankCode && form.bankName && !options.some((option) => option.value === form.bankCode)) options.unshift({ value: form.bankCode, label: form.bankName });
  return options;
});
const defaultHours = () => Array.from({ length: 7 }, (_, day) => ({ day, isWorking: day !== 0, start: '09:00', end: '18:00', breakStart: '', breakEnd: '' }));
const form = reactive({
  name: '', title: '', bio: '', email: '', phone: '', avatarUrl: '', color: '#FF5A1F',
  isBookable: true, isActive: true, weeklySchedule: defaultHours() as { day: number; isWorking: boolean; start: string; end: string; breakStart: string; breakEnd: string }[],
  timeOff: [] as { startAt: string; endAt: string; reason: string }[],
  salaryEnabled: false, payFrequency: 'monthly' as 'daily' | 'weekly' | 'monthly' | 'per_service', payRate: '', salaryStartDate: '', bankName: '', bankCode: '', accountNumber: '', accountName: '',
});
const activeCount = computed(() => items.value.filter((p) => p.isActive).length);
const bookableCount = computed(() => items.value.filter((p) => p.isBookable && p.isActive).length);

function reset() {
  Object.assign(form, { name: '', title: '', bio: '', email: '', phone: '', avatarUrl: '', color: '#FF5A1F', isBookable: true, isActive: true, weeklySchedule: defaultHours(), timeOff: [], salaryEnabled: false, payFrequency: 'monthly' as 'daily' | 'weekly' | 'monthly' | 'per_service', payRate: '', salaryStartDate: '', bankName: '', bankCode: '', accountNumber: '', accountName: '' });
  editing.value = null;
}
function openCreate() { reset(); open.value = true; }
function openEdit(provider: Provider) {
  editing.value = provider;
  const schedule = days.map((_, day) => {
    const found = provider.weeklySchedule.find((d) => d.day === day);
    return { day, isWorking: found?.isWorking ?? false, start: found?.start || '09:00', end: found?.end || '18:00', breakStart: found?.breaks?.[0]?.start || '', breakEnd: found?.breaks?.[0]?.end || '' };
  });
  Object.assign(form, {
    name: provider.name, title: provider.title, bio: provider.bio, email: provider.email || '',
    phone: provider.phone || '', avatarUrl: provider.avatarUrl || '', color: provider.color,
    isBookable: provider.isBookable, isActive: provider.isActive, weeklySchedule: schedule,
    timeOff: provider.timeOff.map((t) => ({ startAt: t.startAt.slice(0, 10), endAt: t.endAt.slice(0, 10), reason: t.reason })),
    salaryEnabled: Boolean(provider.salaryEnabled), payFrequency: provider.payFrequency || 'monthly', payRate: (provider.payRateKobo || provider.monthlySalaryKobo) ? String((provider.payRateKobo || provider.monthlySalaryKobo || 0) / 100) : '',
    salaryStartDate: provider.salaryStartDate || '', bankName: provider.bankName || '', bankCode: provider.bankCode || '',
    accountNumber: '', accountName: provider.accountName || '',
  });
  open.value = true;
}
function addTimeOff() { form.timeOff.push({ startAt: '', endAt: '', reason: 'Time off' }); }
async function loadBanks() {
  banksLoading.value = true;
  try { banks.value = await businessesApi.settlementBanks(); }
  catch (error) { accountError.value = (error as Error).message; }
  finally { banksLoading.value = false; }
}
async function resolveAccount() {
  accountError.value = '';
  if (!form.bankCode || !/^\d{10}$/.test(form.accountNumber)) return;
  resolvingAccount.value = true;
  try {
    const result = await businessesApi.resolveSettlementAccount({ bankCode: form.bankCode, accountNumber: form.accountNumber });
    form.accountName = result.accountName;
    form.bankName = banks.value.find((bank) => bank.code === form.bankCode)?.name || form.bankName;
  } catch (error) {
    form.accountName = '';
    accountError.value = (error as Error).message;
  } finally { resolvingAccount.value = false; }
}
watch(() => form.accountNumber, (value) => { form.accountName = ''; accountError.value = ''; if (/^\d{10}$/.test(value)) void resolveAccount(); });
watch(() => form.bankCode, () => { if (/^\d{10}$/.test(form.accountNumber)) void resolveAccount(); });
async function save() {
  if (form.name.trim().length < 2) return toast.error('Add a name for this team member.');
  if (form.salaryEnabled && form.accountNumber && (!form.bankCode || !form.accountName)) return toast.error('Choose a bank and resolve the account number before saving.');
  saving.value = true;
  try {
    const payload = {
      name: form.name.trim(), title: form.title.trim(), bio: form.bio.trim(),
      email: form.email || null, phone: form.phone || null, avatarUrl: form.avatarUrl || null,
      color: form.color, isBookable: form.isBookable, ...(editing.value ? { isActive: form.isActive } : {}),
      weeklySchedule: form.weeklySchedule.map((d) => ({ day: d.day, isWorking: d.isWorking, start: d.start, end: d.end, breaks: d.breakStart && d.breakEnd ? [{ start: d.breakStart, end: d.breakEnd }] : [] })),
      timeOff: form.timeOff.filter((t) => t.startAt && t.endAt).map((t) => ({ startAt: `${t.startAt}T00:00:00+01:00`, endAt: `${t.endAt}T23:59:59+01:00`, reason: t.reason })),
      salaryEnabled: form.salaryEnabled, payFrequency: form.payFrequency, payRateKobo: Math.round(Number(form.payRate.replace(/[^0-9.]/g, '')) * 100),
      salaryStartDate: form.salaryStartDate || null, bankName: form.bankName || null, bankCode: form.bankCode || null,
      accountName: form.accountName || null, ...(form.accountNumber ? { accountNumber: form.accountNumber } : {}),
    };
    if (editing.value) await update(editing.value.id, payload as Partial<Provider>);
    else await create(payload as Partial<Provider>);
    toast.success(editing.value ? 'Team member updated.' : 'Team member added.');
    open.value = false;
  } catch (error) { toast.error((error as Error).message); }
  finally { saving.value = false; }
}
async function hide() {
  if (!removing.value) return;
  try { await remove(removing.value.id); toast.success('Team member hidden from new bookings.'); removing.value = null; }
  catch (error) { toast.error((error as Error).message); }
}
async function deletePermanently() {
  if (!deleting.value) return;
  try { await removePermanently(deleting.value.id); toast.success('Team member deleted.'); deleting.value = null; }
  catch (error) { toast.error((error as Error).message); }
}
function hoursFor(provider: Provider) {
  const working = provider.weeklySchedule.filter((d) => d.isWorking);
  if (!working.length) return 'Uses business hours';
  return `${working.length} days · ${working[0].start}–${working[0].end}`;
}
onMounted(async () => { await Promise.all([load(), loadBanks()]); });
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Team & schedules" subtitle="Who delivers the work, when they are available and what they have completed." eyebrow="People">
      <template #actions><NuxtLink to="/app/payroll" class="hidden items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-xs font-bold text-muted hover:bg-raised sm:inline-flex"><Banknote class="h-4 w-4" /> Payroll</NuxtLink><BaseButton @click="openCreate"><Plus class="h-4 w-4" /> Add team member</BaseButton></template>
    </PageHeader>

    <div class="grid gap-3 sm:grid-cols-3">
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Team</p><p class="mt-1 font-display text-2xl font-bold">{{ activeCount }}</p></div>
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Bookable</p><p class="mt-1 font-display text-2xl font-bold text-success">{{ bookableCount }}</p></div>
      <div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-muted">Services assigned</p><NuxtLink to="/app/services" class="mt-1 inline-flex items-center gap-1 font-display text-2xl font-bold hover:text-brand-600">Manage <Scissors class="h-4 w-4" /></NuxtLink></div>
    </div>

    <div v-if="loading" class="grid gap-3 sm:grid-cols-2"><div v-for="i in 4" :key="i" class="skeleton h-40 rounded-3xl" /></div>
    <BaseEmptyState v-else-if="!items.length" title="Add your first team member" message="Even a solo owner should be on the team so customers can choose who they want to see." action-label="Add team member" @action="openCreate">
      <template #icon><UserRoundCog class="h-9 w-9" /></template>
    </BaseEmptyState>
    <div v-else class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" data-tour="team-list">
      <article v-for="provider in items" :key="provider.id" class="card p-5">
        <div class="flex items-start gap-3">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl text-sm font-bold text-white" :style="{ background: provider.color }">
            <img v-if="provider.avatarUrl" :src="provider.avatarUrl" :alt="provider.name" class="h-full w-full object-cover"><span v-else>{{ provider.name.slice(0, 1) }}</span>
          </div>
          <div class="min-w-0 flex-1"><h3 class="truncate font-display text-lg font-bold">{{ provider.name }}</h3><p class="text-[11px] text-muted">{{ provider.title || 'Team member' }}</p></div>
          <BaseBadge :variant="provider.isActive && provider.isBookable ? 'success' : 'neutral'">{{ provider.isActive && provider.isBookable ? 'Bookable' : 'Hidden' }}</BaseBadge>
        </div>
        <p v-if="provider.bio" class="mt-3 line-clamp-2 text-[12px] leading-relaxed text-muted">{{ provider.bio }}</p>
        <div class="mt-4 space-y-2 border-t border-line pt-3 text-[11px]">
          <p class="flex items-center gap-2 text-muted"><Clock3 class="h-3.5 w-3.5" /> {{ hoursFor(provider) }}</p>
          <p class="flex items-center gap-2 text-muted"><CalendarDays class="h-3.5 w-3.5" /> {{ provider.upcomingBookings || 0 }} upcoming · {{ provider.completedBookings || 0 }} completed</p>
          <p v-if="provider.salaryEnabled" class="flex items-center gap-2 text-muted"><Banknote class="h-3.5 w-3.5" /> {{ formatNaira(provider.payRateKobo || provider.monthlySalaryKobo || 0) }} / {{ provider.payFrequency === 'per_service' ? 'completed service' : provider.payFrequency || 'month' }}</p>
        </div>
        <div class="mt-4 space-y-2 border-t border-line pt-3">
          <NuxtLink :to="`/app/team/${provider.id}`" class="flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-raised/70 px-3 text-[11px] font-bold text-brand-700 transition hover:bg-raised"><ArrowUpRight class="h-3.5 w-3.5" /> View performance</NuxtLink>
          <div class="grid grid-cols-3 gap-1.5">
            <button type="button" class="flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold text-muted transition hover:bg-raised hover:text-ink" @click="openEdit(provider)"><Pencil class="h-3.5 w-3.5" /> Edit</button>
            <button type="button" class="flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold text-muted transition hover:bg-raised hover:text-ink" @click="removing = provider"><EyeOff class="h-3.5 w-3.5" /> Hide</button>
            <button type="button" class="flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold text-danger transition hover:bg-danger/5" @click="deleting = provider"><Trash2 class="h-3.5 w-3.5" /> Delete</button>
          </div>
        </div>
      </article>
    </div>

    <BaseModal v-model:open="open" :title="editing ? 'Edit team member' : 'Add team member'" description="Customers choose who delivers their appointment." size="lg">
      <form class="space-y-5" @submit.prevent="save">
        <div class="grid gap-4 sm:grid-cols-2">
          <BaseInput v-model="form.name" label="Name" placeholder="e.g. Amaka" required />
          <BaseInput v-model="form.title" label="Role" placeholder="Braider, barber, nail artist…" />
          <BaseInput v-model="form.email" label="Email" type="email" placeholder="Optional" />
          <BaseInput v-model="form.phone" label="Phone" placeholder="Optional" />
          <BaseInput v-model="form.avatarUrl" label="Photo URL" placeholder="https://…" />
          <div><p class="label-base">Colour</p><input v-model="form.color" type="color" class="h-12 w-full rounded-2xl border border-line bg-surface p-1"></div>
        </div>
        <BaseTextarea v-model="form.bio" label="Short bio" placeholder="What should customers know about them?" />
        <div class="flex flex-wrap gap-4"><label class="flex items-center gap-2 text-sm font-semibold"><input v-model="form.isBookable" type="checkbox" class="h-4 w-4"> Bookable</label><label class="flex items-center gap-2 text-sm font-semibold"><input v-model="form.isActive" type="checkbox" class="h-4 w-4"> Active</label></div>
        <div>
          <div class="flex items-center justify-between"><p class="label-base mb-0">Weekly working hours</p><span class="text-[10px] text-muted">Leave all off to use business hours</span></div>
          <div class="mt-2 space-y-2">
            <div v-for="d in form.weeklySchedule" :key="d.day" class="rounded-xl border border-line p-2">
              <div class="grid grid-cols-[70px_28px_1fr_1fr] items-center gap-2">
                <span class="text-xs font-bold">{{ days[d.day] }}</span>
                <input v-model="d.isWorking" type="checkbox" class="h-4 w-4" :aria-label="`${days[d.day]} working`">
                <input v-model="d.start" type="time" class="input-base !py-2 !text-xs" :disabled="!d.isWorking" :aria-label="`${days[d.day]} start`">
                <input v-model="d.end" type="time" class="input-base !py-2 !text-xs" :disabled="!d.isWorking" :aria-label="`${days[d.day]} end`">
              </div>
              <div v-if="d.isWorking" class="mt-1.5 grid grid-cols-[70px_1fr_1fr] items-center gap-2">
                <span class="text-[9px] font-semibold text-muted">Break</span>
                <input v-model="d.breakStart" type="time" class="input-base !py-1.5 !text-[10px]" :aria-label="`${days[d.day]} break start`">
                <input v-model="d.breakEnd" type="time" class="input-base !py-1.5 !text-[10px]" :aria-label="`${days[d.day]} break end`">
              </div>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-line p-4">
          <div class="flex items-center justify-between gap-3"><div><p class="text-sm font-bold">Payroll</p><p class="mt-1 text-[11px] text-muted">Optional monthly salary paid through Ojaly after owner approval.</p></div><label class="flex items-center gap-2 text-sm font-semibold"><input v-model="form.salaryEnabled" type="checkbox" class="h-4 w-4"> Enable</label></div>
          <div v-if="form.salaryEnabled" class="mt-4 grid gap-3 sm:grid-cols-2"><BaseSelect v-model="form.payFrequency" label="Pay frequency" :options="[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }, { value: 'per_service', label: 'Per completed service' }]" /><BaseInput v-model="form.payRate" :label="form.payFrequency === 'per_service' ? 'Rate per completed service' : form.payFrequency === 'daily' ? 'Daily rate' : form.payFrequency === 'weekly' ? 'Weekly rate' : 'Monthly salary'" prefix="₦" inputmode="decimal" /><BaseDatePicker v-model="form.salaryStartDate" label="Salary start date" /><div class="sm:col-span-2"><BaseSelect v-model="form.bankCode" label="Bank name" :options="bankOptions" :placeholder="banksLoading ? 'Loading banks…' : 'Choose a bank'" searchable /><p v-if="accountError" class="mt-1 text-[10px] font-semibold text-danger">{{ accountError }}</p></div><BaseInput v-model="form.accountNumber" :label="editing?.bankAccountLast4 ? 'Account number (leave blank to keep)' : 'Account number'" placeholder="0123456789" inputmode="numeric" :maxlength="10" /><div class="flex items-end"><div class="w-full rounded-xl border border-line bg-raised/50 px-3 py-3 text-xs"><p class="text-[9px] font-bold uppercase tracking-wider text-muted">Account name</p><p class="mt-1 flex items-center gap-1.5 font-semibold" :class="form.accountName ? 'text-success' : 'text-muted'"><Loader2 v-if="resolvingAccount" class="h-3.5 w-3.5 animate-spin" /><CheckCircle2 v-else-if="form.accountName" class="h-3.5 w-3.5" />{{ resolvingAccount ? 'Resolving…' : form.accountName || 'Resolved automatically from bank + account number' }}</p></div></div></div>
        </div>
        <div>
          <div class="flex items-center justify-between"><p class="label-base mb-0">Time off</p><button type="button" class="text-xs font-bold text-brand-600" @click="addTimeOff">+ Add time off</button></div>
          <div v-for="(off, i) in form.timeOff" :key="i" class="mt-2 grid gap-2 rounded-2xl border border-line p-3 sm:grid-cols-[1fr_1fr_1fr_36px]">
            <BaseDatePicker v-model="off.startAt" label="From" />
            <BaseDatePicker v-model="off.endAt" label="To" />
            <BaseInput v-model="off.reason" label="Reason" placeholder="Holiday" />
            <button type="button" class="flex h-11 items-center justify-center self-end rounded-xl text-danger hover:bg-danger/5" aria-label="Remove time off" @click="form.timeOff.splice(i, 1)">×</button>
          </div>
        </div>
        <div class="flex justify-end gap-2"><BaseButton type="button" variant="ghost" @click="open = false">Cancel</BaseButton><BaseButton type="submit" :loading="saving"><UserRoundCog class="h-4 w-4" /> Save team member</BaseButton></div>
      </form>
    </BaseModal>

    <ConfirmDialog :open="!!removing" danger title="Hide this team member?" message="They will stop accepting new bookings. Existing appointments stay intact." confirm-label="Hide member" @update:open="(v) => { if (!v) removing = null; }" @confirm="hide" />
    <ConfirmDialog :open="!!deleting" danger title="Delete this team member?" :message="deleting ? `${deleting.name} will be permanently removed from the team. Their past bookings and receipts stay in your records, but their profile, earnings and check-in link will be deleted. This cannot be undone.` : ''" confirm-label="Delete permanently" @update:open="(v) => { if (!v) deleting = null; }" @confirm="deletePermanently" />
  </div>
</template>
