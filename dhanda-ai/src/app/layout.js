import './globals.css';

export const metadata = {
  title: 'Dhanda AI - AI-Powered Marketing for Your Business',
  description: 'Supercharge your business marketing with AI. Generate content, manage campaigns, and grow your brand with Dhanda AI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
