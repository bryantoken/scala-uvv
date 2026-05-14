import Image from "next/image";
import type { ReactNode } from "react";
import { logoutAction } from "../actions";
import { SidebarNav } from "./sidebar-nav";
import { MobileNav } from "./mobile-nav";

type DashboardLayoutProps = {
  title: string;
  children: ReactNode;
};

export function DashboardLayout({ title, children }: DashboardLayoutProps) {
  return (
    <main className="flex min-h-dvh bg-neutral-50 text-neutral-950">
      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-neutral-200 bg-white lg:flex">
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-neutral-100 px-5">
          <Image
            src="/logo-scala.JPG"
            alt="Scala"
            width={80}
            height={32}
            className="h-auto w-20"
            priority
          />
          <div className="h-7 w-px bg-neutral-200" />
          <Image
            src="/logo-uvv.png"
            alt="Universidade Vila Velha"
            width={36}
            height={36}
            className="size-9 object-contain"
            priority
          />
        </div>

        {/* Nav */}
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
          <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
            Menu
          </p>
          <SidebarNav />
        </div>

        {/* Rodapé */}
        <div className="shrink-0 border-t border-neutral-100 px-3 py-3">
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-neutral-500 transition hover:bg-red-50 hover:text-red-600"
            >
              <LogoutIcon className="size-[18px] shrink-0" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-5 sm:px-8 lg:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-neutral-400">
              Plataforma Scala
            </p>
            <h1 className="text-lg font-semibold text-neutral-950">{title}</h1>
          </div>

          <MobileNav />
        </header>

        <div className="px-5 py-6 pb-24 sm:px-8 lg:px-8 lg:pb-8">{children}</div>
      </section>
    </main>
  );
}

function LogoutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none">
      <path
        d="M7.5 17.5H4a1 1 0 01-1-1v-13a1 1 0 011-1h3.5M13.5 14l3.5-4-3.5-4M17 10H8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
