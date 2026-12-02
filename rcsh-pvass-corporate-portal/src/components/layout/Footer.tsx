import React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Shield, MapPin, Phone, Mail, Clock } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  const contacts = useTranslations('contacts');

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center border border-white/10">
                <Shield className="w-5 h-5 text-rescue-500" />
              </div>
              <span className="font-display font-extrabold text-lg text-white">
                ТОО «РЦШ ПВАСС»
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">{t('description')}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              11 филиалов • 80 точек дислокации
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t('navigation')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-rescue-500 transition-colors">{nav('about')}</Link></li>
              <li><Link href="/industries" className="hover:text-rescue-500 transition-colors">{nav('industries')}</Link></li>
              <li><Link href="/wild-well-control" className="hover:text-rescue-500 transition-colors">{nav('wildWellControl')}</Link></li>
              <li><Link href="/clients-partners" className="hover:text-rescue-500 transition-colors">{nav('clients')}</Link></li>
              <li><Link href="/branches" className="hover:text-rescue-500 transition-colors">{nav('branches')}</Link></li>
              <li><Link href="/news" className="hover:text-rescue-500 transition-colors">{nav('news')}</Link></li>
              <li><Link href="/media" className="hover:text-rescue-500 transition-colors">{nav('media')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t('services')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services/emergency-rescue" className="hover:text-rescue-500 transition-colors">Аварийно-спасательные и горноспасательные работы</Link></li>
              <li><Link href="/services/well-control" className="hover:text-rescue-500 transition-colors">Противофонтанные работы</Link></li>
              <li><Link href="/services/fire-safety" className="hover:text-rescue-500 transition-colors">Пожарная безопасность</Link></li>
              <li><Link href="/services/gas-rescue" className="hover:text-rescue-500 transition-colors">Газоспасательные работы</Link></li>
              <li><Link href="/services/industrial-maintenance" className="hover:text-rescue-500 transition-colors">Обслуживание ОПО</Link></li>
              <li><Link href="/services/training" className="hover:text-rescue-500 transition-colors">Обучение персонала</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-4">
              {t('contacts')}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-rescue-500 shrink-0 mt-1" />
                <span>{contacts('addressValue')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-rescue-500 shrink-0 mt-1" />
                <span>+7 (727) 267-01-05</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-rescue-500 shrink-0 mt-1" />
                <span>ca@centrspas.kz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-rescue-500 shrink-0 mt-1" />
                <span>{contacts('hoursValue')}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} ТОО «РЦШ ПВАСС». {t('rights')}</p>
          <p className="max-w-xl sm:text-right">{t('dataDisclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
