import { BaseApi } from '~/api/base/BaseApi';
export interface CrewCheckinView { id: string; providerName: string; bookingNumber: string; workDate: string; partnerProviderName?: string | null; note?: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; }
class CrewApi extends BaseApi {
  constructor() { super('/crew-checkins'); }
  listForDate(date?: string): Promise<CrewCheckinView[]> { return this.request('get', '', undefined, date ? { date } : undefined); }
  setStatus(id: string, status: 'approved' | 'rejected'): Promise<CrewCheckinView> { return this.request('patch', `/${id}`, { status }); }
}
export const crewApi = new CrewApi();
