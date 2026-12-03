import Image from "next/image";
import Link from "next/link";
import { getMerchantHref, type Merchant } from "@/content/merchants";
import { splitDirectoryGroups } from "@/lib/content/get-merchants";

export function MerchantsDirectorySection({
  merchants,
}: {
  merchants: Merchant[];
}) {
  const { food, retail } = splitDirectoryGroups(merchants);

  return (
    <section className="bg-secondary px-6 py-12 md:px-16 md:py-16">
      <div className="mx-auto flex max-w-[960px] flex-col gap-14 md:gap-16">
        <MerchantGroup title="Food Merchants" merchants={food} />
        <MerchantGroup title="Retail Merchants" merchants={retail} />
      </div>
    </section>
  );
}

function MerchantGroup({
  title,
  merchants,
}: {
  title: string;
  merchants: Merchant[];
}) {
  if (!merchants.length) return null;

  return (
    <div>
      <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.5rem)] uppercase leading-none text-primary">
        {title}
      </h2>
      <ul className="mt-10 flex flex-col gap-16 md:gap-28">
        {merchants.map((merchant) => (
          <li key={merchant.slug}>
            <OrgMerchantRow merchant={merchant} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function OrgMerchantRow({ merchant }: { merchant: Merchant }) {
  const href = getMerchantHref(merchant.slug);
  const hours = merchant.directoryHours ?? [];

  return (
    <article className="grid items-center gap-8 py-4 sm:grid-cols-[minmax(280px,42%)_1fr] sm:gap-12 md:gap-16">
      <Link
        href={href}
        className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center overflow-hidden"
      >
        <Image
          src={merchant.image.src}
          alt={merchant.image.alt}
          fill
          className="object-contain"
          sizes="300px"
        />
      </Link>

      <div className="flex min-w-0 flex-col">
        <h3 className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4.5vw,4rem)] leading-none uppercase text-primary">
          <Link href={href} className="hover:brightness-95">
            {merchant.name}
          </Link>
        </h3>

        {hours.length > 0 ? (
          <div className="mt-4 space-y-3">
            {hours.map((line) => (
              <HoursLine key={line} line={line} />
            ))}
          </div>
        ) : null}

        <Link
          href={href}
          className="mt-6 flex w-full items-center justify-center bg-accent px-6 py-3 font-[family-name:var(--font-display)] text-lg uppercase tracking-wide text-text-inverse transition hover:brightness-95 md:text-xl"
        >
          Learn More
        </Link>
      </div>
    </article>
  );
}

function HoursLine({ line }: { line: string }) {
  const colon = line.indexOf(":");
  if (colon === -1) {
    return (
      <p className="font-[family-name:var(--font-body)] text-base text-mpm-text md:text-lg">
        {line}
      </p>
    );
  }

  const label = line.slice(0, colon + 1);
  const times = line.slice(colon + 1).trim();

  return (
    <p className="font-[family-name:var(--font-body)] text-base leading-snug text-mpm-text md:text-lg">
      <span className="font-bold">{label}</span>
      <br />
      {times}
    </p>
  );
}
