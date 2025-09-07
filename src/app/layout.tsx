import './globals.css';
import Navbar from './Navbar'; // ✅ import

export const metadata = {
  title: 'Windsurf Dashboard',
  description: 'Secure Dashboard with Next.js & JWT',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar /> {/* ✅ ab ye use ho raha hai */}
        {children}
      </body>
    </html>
  );
}
