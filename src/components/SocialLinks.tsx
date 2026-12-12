import { siteConfig, type SocialKey } from "@/lib/site";

const labels: Record<SocialKey, string> = { linkedin: "LinkedIn", x: "X", facebook: "Facebook", github: "GitHub" };
const paths: Record<SocialKey, string> = {
  linkedin: "M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21H9z",
  x: "M17.5 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.9zm-1.1 16.2h1.7L6.7 4.7H4.9z",
  facebook: "M14 8V6.3c0-.8.2-1.3 1.4-1.3H17V2h-2.5C11.6 2 10.5 3.6 10.5 6.2V8H8v3h2.5v10H14V11h2.6l.4-3z",
  github: "M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0012 2z",
};

/** Renders only the social links that are configured in src/lib/site.ts */
export function SocialLinks() {
  const items = (Object.keys(siteConfig.social) as SocialKey[]).filter((k) => siteConfig.social[k]);
  if (items.length === 0) return null;
  return (
    <ul className="flex gap-3">
      {items.map((k) => (
        <li key={k}>
          <a
            href={siteConfig.social[k]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={labels[k]}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 hover:border-teal hover:text-teal"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d={paths[k]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
