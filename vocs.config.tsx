import { defineConfig } from 'vocs'
import { sidebar } from './sidebar'

export default defineConfig({
  title: 'Silius',
  logoUrl: '/silius-logo.png',
  iconUrl: { light: '/favicon.png', dark: '/favicon.png' },
  sidebar,
  head() {
    return (
      <>
        <meta name="twitter:card" content="summary" />
        <meta property="og:title" content="Silius Docs" />
        <meta property="og:description" content="Abstract Blockchain Accounts and Interop Between L1 and L2s" />
        <meta property="og:image" content="https://raw.githubusercontent.com/silius-rs/book/master/docs/publics/banner.png" />
      </>
    )
  },
  socials: [
    { icon: 'github', link: "https://github.com/silius-rs/silius" },
    { icon: 'telegram', link: "https://t.me/+tQwXUnKHJps0ZGJk" },
    { icon: 'x', link: "https://x.com/vidkersic" },
  ],
  topNav: [
    {
      text: 'Docs',
      link: '/introduction/getting-started',
    },
    {
      text: 'Repository',
      link: 'https://github.com/silius-rs/silius',
    },
    // {
    //   text: 'docs.rs',
    //   link: 'https://docs.rs/silius/latest/silius/',
    // },
  ],
  editLink: {
    pattern: 'https://github.com/silius-rs/book/edit/main/docs/pages/:path',
    text: 'Suggest changes on GitHub',
  }
})
