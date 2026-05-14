"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { logoutAction } from "../actions";
import { HomeIcon, CalendarIcon, BuildingIcon, ClockIcon, InboxIcon } from "./icons";

const navItems = [
  { label: "Início", href: "/", icon: HomeIcon },
  { label: "Reservas", href: "#", icon: CalendarIcon },
  { label: "Salas", href: "/salas", icon: BuildingIcon },
  { label: "Horários", href: "#", icon: ClockIcon },
  { label: "Solicitações", href: "#", icon: InboxIcon },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex h-10 w-10 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 lg:hidden"
        aria-label="Abrir menu"
      >
        <HamburgerIcon />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute left-0 top-0 flex h-full w-64 flex-col bg-white shadow-xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-100 px-5">
              <div className="flex items-center gap-3">
                <Image src="/logo-scala.JPG" alt="Scala" width={72} height={29} className="h-auto w-[72px]" priority />
                <div className="h-7 w-px bg-neutral-200" />
                <Image src="/logo-uvv.png" alt="UVV" width={32} height={32} className="size-8 object-contain" priority />
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-neutral-400 hover:bg-neutral-100"
                aria-label="Fechar menu"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
              <p className="mb-1 px-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-400">
                Menu
              </p>
              <nav className="space-y-0.5">
                {navItems.map(({ label, href, icon: Icon }) => {
                  const isActive = href !== "#" && pathname === href;
                  return (
                    <Link
                      key={label}
                      href={href}
                      onClick={() => setOpen(false)}
                      className={`group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-sm"
                          : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
                      }`}
                    >
                      <Icon
                        className={`size-[18px] shrink-0 ${
                          isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700"
                        }`}
                      />
                      {label}
                    </Link>
                  );
                })}
              </nav>
            </div>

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
        </div>
      )}

      {/* Bottom bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-neutral-200 bg-white lg:hidden">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = href !== "#" && pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={`flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition ${
                isActive ? "text-indigo-600" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              <Icon className="size-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

function HamburgerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function LogoutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none">
      <path d="M7.5 17.5H4a1 1 0 01-1-1v-13a1 1 0 011-1h3.5M13.5 14l3.5-4-3.5-4M17 10H8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
