import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'ESP32 Smart Traffic & Weather Monitor | Real-Time IoT Dashboard',
  description: 'Live telemetry and historical car logging dashboard powered by ESP32, Firebase RTDB, Firestore, and Next.js.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full bg-[#0B0F19]">
      <body className="h-full text-slate-100 tech-grid-bg antialiased">
        <div className="flex flex-col md:flex-row min-h-screen">
          {/* Navigation Sidebar / Mobile Topbar */}
          <Sidebar />

          {/* Main Workspace Area */}
          <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
