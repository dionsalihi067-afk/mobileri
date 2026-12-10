"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const LoadingScreen = dynamic(() => import("./LoadingScreen"), {
  ssr: false,
});

const SmoothScroll = dynamic(() => import("./SmoothScroll"), {
  ssr: false,
});

const Navbar = dynamic(() => import("./Navbar"));

const WhatsAppButton = dynamic(() => import("./WhatsAppButton"));

interface ClientShellProps {
  children: ReactNode;
}

export default function ClientShell({ children }: ClientShellProps) {
  return (
    <>
      <LoadingScreen />
      <SmoothScroll>
        <Navbar />
        <main className="overflow-x-clip">{children}</main>
      </SmoothScroll>
      <WhatsAppButton />
    </>
  );
}
