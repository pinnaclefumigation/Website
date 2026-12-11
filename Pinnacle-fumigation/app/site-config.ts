export const SITE_URL = "https://www.pinnaclefumigation.co.za";

export type SocialPlatform = "instagram" | "facebook";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  handle: string;
  href: string;
}

// Every page that shows social links reads from this list.
export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    handle: "@pinnaclefumigation",
    href: "https://www.instagram.com/pinnaclefumigation",
  },
  {
    platform: "facebook",
    label: "Facebook",
    handle: "Pinnacle Fumigation Services",
    href: "https://www.facebook.com/profile.php?id=61584791793185",
  },
];
