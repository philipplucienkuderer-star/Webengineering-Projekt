'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import ThemeToggle from './ThemeToggle';
import { AppBar, Box, Button, Toolbar } from '@mui/material';

const links = [
  { href: '/tradingdaten', label: 'DOWNLOAD' },
  { href: '/ueber', label: 'ABOUT' },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <AppBar
      position="static"
      component="nav"
      aria-label="Hauptmenü"
      sx={{ backgroundColor: '#1a1a1a' }}>
      <Toolbar>
        <Button
          href="/"
          color="inherit"
          aria-label="Zur Startseite"
          sx={{ padding: 0, marginRight: 2}}>
          <Image
            src="/logo.svg"
            alt="Tradingdaten Logo"
            width={180}
            height={48}
            priority
          />
        </Button>

        <Box>
          {links.map(({ href, label }) => (
            <Button
              className="button button--nav"
              key={href}
              href={href}
              color="inherit"
              aria-current={pathname === href ? 'page' : undefined}
              sx={{
                color: '#00b6fe',
                fontWeight: pathname === href ? 700 : 400,
                borderRadius: '1rem',
              }}>
              {label}
            </Button>
          ))}
        </Box>

        <Box sx={{ ml: 'auto' }}>
          <ThemeToggle />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
