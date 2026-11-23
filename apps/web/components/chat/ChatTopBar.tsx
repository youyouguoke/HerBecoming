"use client";

import Link from "next/link";
import { useI18n } from "@/components/providers/I18nProvider";

export function ChatTopBar() {
  const { t } = useI18n();

  return (
    <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-outline-variant/30">
      <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop py-md max-w-[1140px] mx-auto">
        <a
          href="/chat?history=1"
          className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors"
          aria-label={t("history.title")}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-label-md text-label-md hidden sm:inline">{t("history.title")}</span>
        </a>

        <a
          href="/chat?new=1"
          className="group inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2 shadow-sm hover:opacity-90 transition-opacity"
        >
          <span className="text-lg leading-none">+</span>
          <span className="font-label-md text-label-md hidden sm:inline">{t("history.new_conversation")}</span>
        </a>
      </div>
    </div>
  );
}
