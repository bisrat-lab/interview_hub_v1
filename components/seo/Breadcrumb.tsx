import Link from "next/link";
import React from "react";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

/**
 * SEO-Optimized Breadcrumb Navigation Component
 * Provides visual breadcrumbs and structured data for search engines
 */
export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="mb-6" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
        {items.map((item, index) => (
          <React.Fragment key={item.url}>
            {index > 0 && <li className="text-gray-400">/</li>}
            <li>
              {index === items.length - 1 ? (
                <span className="font-medium text-gray-900 dark:text-white" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
