import Image from "next/image";

const stores = [
  {
    href: "https://apps.apple.com/us/app/future-nemt/id6758000400",
    src: "/stores/app-store.svg",
    alt: "Download on the App Store",
    width: 135,
  },
  {
    href: "https://play.google.com/store/apps/details?id=com.futrans.futurenemt",
    src: "/stores/google-play.svg",
    alt: "Get it on Google Play",
    width: 135,
  },
];

export default function StoreBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {stores.map(({ href, src, alt, width }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer">
          <Image src={src} alt={alt} width={width} height={40} unoptimized />
        </a>
      ))}
    </div>
  );
}
