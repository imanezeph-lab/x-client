import type { Metadata } from "next";
import "./globals.css";
import { FeatureProvider } from "@/lib/store/FeatureContext";
import FeatureEffects from "@/components/features/FeatureEffects";
import Sidebar from "@/components/layout/Sidebar";
import BottomBar from "@/components/layout/BottomBar";
import SearchBar from "@/components/layout/SearchBar";

export const metadata: Metadata = {
  title: "X Client",
  description: "Custom Twitter/X client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full bg-white dark:bg-black text-gray-900 dark:text-white">
        <FeatureProvider>
          <FeatureEffects />
          <div className="flex h-full">
            <Sidebar />
            <main className="flex-1 lg:ml-64 min-h-full pb-14 lg:pb-0">
              <div className="flex max-w-6xl mx-auto">
                <div className="flex-1 min-h-screen border-r border-gray-200 dark:border-gray-800 max-w-[600px]">
                  {children}
                </div>
                <aside className="hidden lg:block w-[350px] shrink-0 px-6 py-3">
                  <SearchBar />
                  <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Trends for you</h2>
                    <div className="space-y-4">
                      {['#AI', '#Tech', '#WebDev', '#NextJS', '#OpenSource'].map((tag, i) => (
                        <div key={i} className="text-sm">
                          <p className="text-gray-500 dark:text-gray-400 text-xs">Trending {i + 1}</p>
                          <p className="font-bold text-gray-900 dark:text-white">{tag}</p>
                          <p className="text-gray-500 dark:text-gray-400 text-xs">{Math.floor(Math.random() * 100)}K posts</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </main>
          </div>
          <BottomBar />
        </FeatureProvider>
      </body>
    </html>
  );
}
