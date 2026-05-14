"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentType, SVGProps } from "react";
import { HomeIcon, CalendarIcon, BuildingIcon, ClockIcon, InboxIcon, SettingsIcon } from "./icons";

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: number;
};

const navigationItems: NavItem[] = [
  { label: "Início", href: "/", icon: HomeIcon },
  { label: "Reservas", href: "#", icon: CalendarIcon },
  { label: "Salas", href: "/salas", icon: BuildingIcon },
  { label: "Horários", href: "#", icon: ClockIcon },
  { label: "Solicitações", href: "#", icon: InboxIcon },
  { label: "Configurações", href: "#", icon: SettingsIcon },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-8 flex-1 space-y-0.5" aria-label="Menu principal">
      {navigationItems.map((item) => {
        const isActive = item.href !== "#" && pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-all ${
              isActive
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
            }`}
          >
            <Icon
              className={`size-[18px] shrink-0 transition-colors ${
                isActive ? "text-white" : "text-neutral-400 group-hover:text-neutral-700"
              }`}
            />
            <span className="truncate">{item.label}</span>
            {item.badge != null && (
              <span
                className={`ml-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                  isActive ? "bg-white/20 text-white" : "bg-indigo-100 text-indigo-700"
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
