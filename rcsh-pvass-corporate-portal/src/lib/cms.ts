import { SERVICES_DATA } from '@/data/services';
import { INDUSTRIES_DATA } from '@/data/industries';
import { BRANCHES_DATA } from '@/data/branches';
import { NEWS_DATA } from '@/data/news';
import { MEDIA_DATA } from '@/data/media';
import { KPI_METRICS, CERTIFICATE_SLOTS } from '@/data/company';
import { CLIENTS_PARTNERS_DATA } from '@/data/clients';

export const cmsRepository = {
  async getServices() { return SERVICES_DATA; },
  async getServiceBySlug(slug: string) { return SERVICES_DATA.find((s) => s.slug === slug) ?? null; },
  async getIndustries() { return INDUSTRIES_DATA; },
  async getBranches() { return BRANCHES_DATA; },
  async getBranchBySlug(slug: string) { return BRANCHES_DATA.find((b) => b.slug === slug) ?? null; },
  async getNews() { return [...NEWS_DATA].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)); },
  async getNewsBySlug(slug: string) { return NEWS_DATA.find((n) => n.slug === slug) ?? null; },
  async getMedia() { return MEDIA_DATA; },
  async getKpis() { return KPI_METRICS; },
  async getCertificates() { return CERTIFICATE_SLOTS; },
  async getClientsAndPartners() { return CLIENTS_PARTNERS_DATA; },
};
