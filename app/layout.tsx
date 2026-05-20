import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CUBV — Copa Unidos Bela Vista',
  description: 'Acervo Oficial da Copa Unidos Bela Vista',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
