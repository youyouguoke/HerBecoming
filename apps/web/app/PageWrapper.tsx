"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  const pathname = usePathname();
  const isChat = pathname === "/chat";

  return (
    <>
      {children}
      {!isChat && <SiteFooter />}
    </>
  );
}
