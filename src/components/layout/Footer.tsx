"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  CONTACT_PHONE,
  TELEGRAM_CHANNEL,
  TELEGRAM_DM_URL,
  TIKTOK_URL,
  INSTAGRAM_URL,
  LOCATION_TEXT,
  MAP_URL,
} from "@/lib/constants";
import { TelegramIcon } from "@/components/icons/TelegramIcon";
import { TikTokIcon } from "@/components/icons/TikTokIcon";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Brand } from "./Brand";

const SOCIALS = [
  { href: TELEGRAM_CHANNEL, label: "Telegram", Icon: TelegramIcon },
  { href: TIKTOK_URL, label: "TikTok", Icon: TikTokIcon },
  { href: INSTAGRAM_URL, label: "Instagram", Icon: InstagramIcon },
];

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-teal-950 text-teal-50">
      <div className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-gold-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-600/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Brand tone="light" size="md" />
          <p className="mt-3 max-w-xs text-sm text-teal-200">
            {t.footer.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-300">
            {t.footer.contact}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-teal-100">
            <li>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="hover:text-gold-300">
                {CONTACT_PHONE}
              </a>
            </li>
            <li>
              <a
                href={TELEGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-300"
              >
                @Liyu_2119
              </a>
            </li>
            <li>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-1.5 hover:text-gold-300"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>{LOCATION_TEXT}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-gold-300">
            {t.footer.followUs}
          </h3>
          <div className="mt-3 flex items-center gap-3">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="glass flex h-9 w-9 items-center justify-center rounded-full text-teal-50 transition-colors hover:bg-gold-500/80 hover:text-teal-900"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-xs text-teal-300 sm:flex-row">
          <p>
            &copy; {year} Liyu Outfit. {t.footer.rights}
          </p>
          <Link href="/admin/login" className="hover:text-gold-300">
            {t.nav.admin}
          </Link>
        </div>
      </div>
    </footer>
  );
}
