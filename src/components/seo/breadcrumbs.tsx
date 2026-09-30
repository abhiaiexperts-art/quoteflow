import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { SchemaOrg, buildBreadcrumbSchema } from "./schema-org";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  showHome?: boolean;
}

export function Breadcrumbs({
  items,
  className = "",
  showHome = true,
}: BreadcrumbsProps) {
  const hasRootItem =
    items.length > 0 &&
    (items[0].href === "/" ||
      items[0].name.toLowerCase() === "home" ||
      items[0].name.toLowerCase() === "inicio");

  const fullItems: BreadcrumbItem[] =
    showHome && !hasRootItem
      ? [{ name: "Home", href: "/" }, ...items]
      : items;

  const schemaItems = fullItems.map((item) => ({
    name: item.name,
    item: item.href,
  }));

  return (
    <>
      <SchemaOrg schema={buildBreadcrumbSchema(schemaItems)} />
      <nav
        aria-label="Breadcrumb"
        className={`flex items-center text-xs text-[var(--color-muted)] overflow-x-auto whitespace-nowrap py-2 ${className}`}
      >
        <ol className="flex items-center gap-1.5 list-none m-0 p-0">
          {fullItems.map((item, index) => {
            const isLast = index === fullItems.length - 1;
            return (
              <li key={`${item.href}-${index}`} className="inline-flex items-center gap-1.5">
                {index > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-[var(--color-muted)] shrink-0" />
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-semibold text-[var(--color-ink)] truncate max-w-[200px] sm:max-w-none"
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="hover:text-[var(--color-primary)] transition-colors flex items-center gap-1"
                  >
                    {index === 0 && showHome && (
                      <Home className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.name}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
