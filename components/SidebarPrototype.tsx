"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  ShieldAlert,
  Package,
  ShieldCheck,
  Scale,
  Scroll,
  Globe,
  Map,
  Landmark,
  Wallet,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Layers,
} from "lucide-react";

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export interface SubItem {
  name: string;
  href: string;
}

export interface NavItem {
  name: string;
  code: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeColor?: string;
  subItems?: SubItem[];
}

export interface NavCategory {
  category: string;
  items: NavItem[];
}

export const navCategories: NavCategory[] = [
  {
    category: "Administration & Governance",
    items: [
      {
        name: "Dashboard / Overview",
        code: "BIS",
        href: "/",
        icon: LayoutDashboard,
      },
      {
        name: "Ordinances & Resolutions",
        code: "BORIS",
        href: "/ordinances",
        icon: Scroll,
        subItems: [
          { name: "Barangay Ordinances", href: "/ordinances?tab=ordinances" },
          { name: "Approved Resolutions", href: "/ordinances?tab=resolutions" },
        ],
      },
      {
        name: "Barangay Development Plan",
        code: "BDP",
        href: "/development-plan",
        icon: Map,
        subItems: [
          {
            name: "Executive Overview",
            href: "/development-plan?tab=overview",
          },
          {
            name: "Sectoral Development",
            href: "/development-plan?tab=sectoral",
          },
          { name: "Annual Investment Plan", href: "/development-plan?tab=aip" },
        ],
      },
      {
        name: "Barangay-Based Institutions",
        code: "BBI",
        href: "/institutions",
        icon: Landmark,
      },
      {
        name: "Public Portal CMS",
        code: "CMS",
        href: "/public-portal",
        icon: Globe,
        subItems: [
          {
            name: "Community Announcements",
            href: "/public-portal?tab=announcements",
          },
          {
            name: "Citizen Information Desk",
            href: "/public-portal?tab=citizen",
          },
        ],
      },
    ],
  },
  {
    category: "Citizen Services & Justice",
    items: [
      {
        name: "Inhabitants Profiling",
        code: "BIPS",
        href: "/profiling",
        icon: Users,
        subItems: [
          { name: "Citizens Directory", href: "/inhabitants/citizens" },
          { name: "Households Register", href: "/inhabitants/households" },
        ],
      },
      {
        name: "Certificates & Clearances",
        code: "BCIS",
        href: "/certifications",
        icon: FileText,
        subItems: [
          { name: "Issue Document", href: "/certifications?tab=issue" },
          {
            name: "Issuance Records & Queue",
            href: "/certifications?tab=queue",
          },
        ],
      },
      {
        name: "Helpdesk & Complaints",
        code: "KPISBH",
        href: "/helpdesk-blotter",
        icon: ShieldAlert,
        badgeColor: "bg-[#e5a623] text-slate-950 font-bold",
        subItems: [
          {
            name: "Blotter Incident Intake",
            href: "/helpdesk-blotter?tab=intake",
          },
          { name: "Case Particulars", href: "/helpdesk-blotter?tab=case" },
          {
            name: "Case Tracking & Records",
            href: "/helpdesk-blotter?tab=tracking",
          },
          {
            name: "Summons & Conciliation",
            href: "/helpdesk-blotter?tab=summons",
          },
          {
            name: "Action Taken & Settlement",
            href: "/helpdesk-blotter?tab=action",
          },
          {
            name: "VAWC Confidential Desk",
            href: "/helpdesk-blotter?tab=vawc",
          },
          { name: "Citizen Feedback", href: "/helpdesk-blotter?tab=feedback" },
        ],
      },
      {
        name: "Gender & Development",
        code: "BGADPBMS",
        href: "/gad-monitoring",
        icon: Scale,
      },
    ],
  },
  {
    category: "Operations, Safety & Finance",
    items: [
      {
        name: "Disaster Resilience",
        code: "BDRIS",
        href: "/disaster-resilience",
        icon: ShieldCheck,
        subItems: [
          {
            name: "Evacuation & Incidents",
            href: "/disaster-resilience?tab=evacuation",
          },
          {
            name: "Community Hazard Map",
            href: "/disaster-resilience?tab=hazard-map",
          },
          {
            name: "Evacuation Centers",
            href: "/disaster-resilience?tab=centers",
          },
        ],
      },
      {
        name: "Asset Management",
        code: "BAMS",
        href: "/assets",
        icon: Package,
        subItems: [
          { name: "Properties & Real Estate", href: "/assets?tab=properties" },
          { name: "Office & Storage Locations", href: "/assets?tab=locations" },
          { name: "Suppliers Registry", href: "/assets?tab=suppliers" },
          { name: "Inspection & Acceptance", href: "/assets?tab=air" },
          { name: "Physical Asset Inventory", href: "/assets?tab=assets" },
          { name: "Custodianship & Issuances", href: "/assets?tab=issuances" },
          { name: "Returns & Disposals", href: "/assets?tab=returns" },
        ],
      },
      {
        name: "Financial Management",
        code: "BFMS",
        href: "/financials",
        icon: Wallet,
      },
    ],
  },
];

export function SidebarPrototype({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");

  // Track expanded accordion state for items with sub-menus
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>(
    () => {
      // Auto-expand the active section based on current path
      const initial: Record<string, boolean> = {};
      navCategories.forEach((cat) => {
        cat.items.forEach((item) => {
          if (
            item.subItems &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`))
          ) {
            initial[item.code] = true;
          }
        });
      });
      return initial;
    },
  );

  const toggleExpand = (code: string) => {
    setExpandedCodes((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-xs lg:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-72 bg-[#F1F5F9] border-r border-slate-200 flex flex-col justify-between shrink-0 transform transition-transform duration-200 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } pt-16 lg:pt-0`}
      >
        {/* Sidebar Header & Categorized Navigation */}
        <div className="flex flex-col flex-1 overflow-y-auto px-3 py-4 space-y-5">
          <div className="px-3 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#580011]" />
              BIMS Navigation
            </span>
            <span className="text-[10px] bg-rose-50 text-[#580011] font-semibold px-2 py-0.5 rounded border border-rose-200">
              DILG MC 2025-104
            </span>
          </div>

          {/* Categories Loop */}
          {navCategories.map((cat) => (
            <div key={cat.category} className="space-y-1">
              <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {cat.category}
              </div>

              <div className="space-y-0.5">
                {cat.items.map((item) => {
                  const Icon = item.icon;
                  const isMainActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                  const hasSub = item.subItems && item.subItems.length > 0;
                  const isExpanded = !!expandedCodes[item.code];

                  return (
                    <div key={item.code} className="space-y-0.5">
                      {/* Main Item Row */}
                      <div
                        className={`group relative flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                          isMainActive
                            ? "bg-[#580011] text-white shadow-xs font-semibold"
                            : "text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="flex items-center gap-2.5 min-w-0 flex-1"
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 transition-colors ${
                              isMainActive
                                ? "text-[#e5a623]"
                                : "text-slate-500 group-hover:text-[#580011]"
                            }`}
                          />
                          <span className="truncate">{item.name}</span>
                        </Link>

                        <div className="flex items-center gap-1.5 shrink-0 ml-1">
                          <span
                            className={`text-[9px] font-mono font-semibold px-1.5 py-0.5 rounded ${
                              item.badgeColor
                                ? item.badgeColor
                                : isMainActive
                                  ? "bg-[#3d000c] text-[#e5a623] border border-[#7a0018]"
                                  : "bg-slate-200 text-slate-600 group-hover:bg-slate-300"
                            }`}
                          >
                            {item.code}
                          </span>

                          {hasSub ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExpand(item.code);
                              }}
                              className="p-1 rounded hover:bg-black/10 transition-colors cursor-pointer"
                              aria-label={`Toggle ${item.name} sub-items`}
                            >
                              {isExpanded ? (
                                <ChevronDown
                                  className={`h-3 w-3 ${
                                    isMainActive
                                      ? "text-[#e5a623]"
                                      : "text-slate-400"
                                  }`}
                                />
                              ) : (
                                <ChevronRight
                                  className={`h-3 w-3 ${
                                    isMainActive
                                      ? "text-[#e5a623]"
                                      : "text-slate-400"
                                  }`}
                                />
                              )}
                            </button>
                          ) : (
                            isMainActive && (
                              <ChevronRight className="h-3 w-3 text-[#e5a623]" />
                            )
                          )}
                        </div>
                      </div>

                      {/* Dropdown Sub-Items Accordion */}
                      {hasSub && isExpanded && (
                        <div className="ml-4 pl-3 border-l-2 border-slate-200 py-1 space-y-0.5">
                          {item.subItems?.map((sub) => {
                            const subTabParam = sub.href.split("?tab=")[1];
                            const isSubActive =
                              pathname === sub.href.split("?")[0] &&
                              (!subTabParam || currentTab === subTabParam);

                            return (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={onClose}
                                className={`block px-2.5 py-1.5 rounded-lg text-[11px] transition-colors truncate ${
                                  isSubActive
                                    ? "bg-rose-50 text-[#580011] font-bold border-l-2 border-[#580011]"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                                }`}
                              >
                                {sub.name}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer System Badge */}
        <div className="p-3 m-3 rounded-xl bg-white/80 border border-slate-200 text-slate-700 shadow-2xs">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="h-3.5 w-3.5 text-[#e5a623]" />
            <span className="text-xs font-bold text-slate-800">
              BIMS v2.5 Architecture
            </span>
          </div>
          <p className="text-[11px] text-slate-500 leading-tight">
            LGU Sta. Lucia • Quezon City Integrated Management Engine
          </p>
          <div className="mt-2 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] text-slate-400 font-mono">
            <span>Status: Operational</span>
            <span className="text-emerald-600 font-semibold">● Live</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default SidebarPrototype;
