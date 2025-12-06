import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BlinkBack - SMS Reminder App',
  description: 'Set reminders via text message or dashboard. Never forget anything again.',
  keywords: ['reminder', 'sms', 'text message', 'productivity', 'schedule'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="animated-gradient min-h-screen">
        {children}
      </body>
    </html>
  );
}

