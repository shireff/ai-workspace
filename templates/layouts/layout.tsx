/**
 * Template: Next.js 15 App Router Layout (Server Component)
 * Replace [FeatureName] and adjust nav/metadata with actual values.
 * Delete this comment block before use.
 */

import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: {
    template: "%s | App Name",
    default: "App Name",
  },
  description: "App description",
};

interface LayoutProps {
  children: ReactNode;
}

export default function FeatureLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <a
            href="/"
            className="text-lg font-semibold text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            App Name
          </a>

          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <a
                  href="/dashboard"
                  className="text-gray-600 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Dashboard
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-gray-200 bg-white py-6">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} App Name
        </div>
      </footer>
    </div>
  );
}
