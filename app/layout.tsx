import type { Metadata } from 'next';
import './globals.css';
import { Sidebar } from '@/components/Sidebar';
import { ThemeProvider } from '@/components/ThemeProvider';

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
    <html lang="en" className="h-full transition-colors duration-200">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="h-full text-slate-900 dark:text-slate-100 tech-grid-bg antialiased transition-colors duration-200">
        <ThemeProvider>
          <div className="flex flex-col md:flex-row min-h-screen">
            {/* Navigation Sidebar / Mobile Topbar */}
            <Sidebar />

            {/* Main Workspace Area */}
            <div className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

