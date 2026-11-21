import Image from "next/image";
import { footer } from "@/content/home";

export function SiteFooter() {
  return (
    <footer className="bg-secondary">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-5 py-8 tablet:px-8 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-8 desktop:px-12">
        <div className="relative h-16 w-[150px] shrink-0">
          <Image
            src={footer.logo.src}
            alt={footer.logo.alt}
            fill
            className="object-contain object-center desktop:object-left"
            sizes="170px"
          />
        </div>

        <ul className="flex flex-col items-center gap-3 desktop:flex-row desktop:gap-10">
          {footer.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-style-accent uppercase tracking-wide text-neutral-brown hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="max-w-[280px] text-center font-[family-name:var(--font-body)] text-xs leading-relaxed text-neutral-brown desktop:max-w-[240px] desktop:text-right">
          {footer.nonprofit}
        </p>
      </div>
    </footer>
  );
}
