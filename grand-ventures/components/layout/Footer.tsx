import Link from "next/link";

type SocialIconProps = {
  size?: number;
};

const FACEBOOK_URL = "https://www.facebook.com/p/Shungu-Africa-61595171992370/";
const INSTAGRAM_URL = "https://www.instagram.com/shunguafrica/";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCfoz84sK9vUywqKKtCpSh8Q";
const TIKTOK_URL = "https://www.tiktok.com/@shungu_africa";

function FacebookIcon({ size = 17 }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M14 8.4V6.8c0-.7.5-.9.9-.9h2.2V2.1L14 2c-3.5 0-4.4 2.6-4.4 4.3v2.1H6.8v4.3h2.8V22H14v-9.3h3.1l.4-4.3H14Z" />
    </svg>
  );
}

function InstagramIcon({ size = 17 }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

function TikTokIcon({ size = 17 }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M19.6 7.2a5.9 5.9 0 0 1-3.5-1.1A5.8 5.8 0 0 1 14.9 3h-3.7v12.2a2.8 2.8 0 1 1-2-2.7V8.7a6.6 6.6 0 1 0 5.7 6.5V9.8a9.4 9.4 0 0 0 5.4 1.7V7.8a5.9 5.9 0 0 1-.7-.1Z" />
    </svg>
  );
}

function YouTubeIcon({ size = 17 }: SocialIconProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M23.5 6.8a3.1 3.1 0 0 0-2.2-2.2C19.5 4.1 12 4.1 12 4.1s-7.5 0-9.3.5A3.1 3.1 0 0 0 .5 6.8C0 8.6 0 12 0 12s0 3.4.5 5.2a3.1 3.1 0 0 0 2.2 2.2c1.8.5 9.3.5 9.3.5s7.5 0 9.3-.5a3.1 3.1 0 0 0 2.2-2.2c.5-1.8-.5-5.2-.5-5.2s0-3.4.5-5.2ZM9.8 15.5V8.5l6.3 3.5-6.3 3.5Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-10 text-center sm:px-8 lg:px-12">
        <nav aria-label="Social media" className="flex items-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex size-9 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <InstagramIcon />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex size-9 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <FacebookIcon />
          </a>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="flex size-9 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <TikTokIcon />
          </a>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex size-9 items-center justify-center rounded-full bg-foreground text-white transition-colors hover:bg-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            <YouTubeIcon />
          </a>
        </nav>

        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-muted-foreground"
        >
          <Link
            href="/experiences"
            className="transition-colors hover:text-brand-blue"
          >
            Experiences
          </Link>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <Link
            href="/contact"
            className="transition-colors hover:text-brand-blue"
          >
            Contact
          </Link>
          <span aria-hidden="true" className="text-border">
            |
          </span>
          <Link
            href="/privacy"
            className="transition-colors hover:text-brand-blue"
          >
            Privacy policy
          </Link>
        </nav>

        <address className="mt-8 text-xs not-italic leading-6 text-muted-foreground">
          <p className="font-semibold text-foreground">Masena Grand Ventures</p>
          <p>4899 Chinotimba (Chinotimba Township), Victoria Falls, Matabeleland North Province, Zimbabwe</p>
          <p>
            Telephone —{" "}
            <a
              href="tel:+263779855169"
              className="underline underline-offset-2 transition-colors hover:text-brand-blue"
            >
              +263 77 985 5169
            </a>
            <span className="mx-1">|</span>
            Email —{" "}
            <a
              href="mailto:muleyapanel@gmail.com"
              className="underline underline-offset-2 transition-colors hover:text-brand-blue"
            >
              muleyapanel@gmail.com
            </a>
          </p>
          <p className="mt-2 text-foreground">
            © Masena Grand Ventures. All rights reserved.
          </p>
        </address>
      </div>
    </footer>
  );
}
