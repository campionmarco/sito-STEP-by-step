import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Il vecchio sito statico esponeva la pagina legale come /note-legali.html.
  // In Next.js la pagina vive su /note-legali: questo rinvio permanente evita
  // che i link salvati o già condivisi finiscano su un 404.
  async redirects() {
    return [
      {
        source: '/note-legali.html',
        destination: '/note-legali',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
