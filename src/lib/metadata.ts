import type { Metadata } from "next";
import { counties } from "./locations";

export const siteUrl = "https://www.futrans.us";
const brand = "Future Transportation";
const video = `${siteUrl}/horizon/future-transportation.mp4`;
const poster = `${siteUrl}/horizon/future-transportation.png`;
const dimensions = { width: 1200, height: 630 };

export function pageMetadata(path: string, subject: string, description: string): Metadata {
  const title = `${subject} | ${brand}`;
  const images = [
    {
      url: poster,
      type: "image/png",
      alt: "Future Transportation van on an orange road beneath the city skyline",
      ...dimensions,
    },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand,
      locale: "en_US",
      url: path,
      title,
      description,
      videos: [{ url: video, secureUrl: video, type: "video/mp4", ...dimensions }],
      // Open Graph requires a poster even when a client can play the video.
      images,
    },
    twitter: {
      card: "player",
      title,
      description,
      players: {
        playerUrl: `${siteUrl}/horizon/player.html`,
        streamUrl: video,
        ...dimensions,
      },
      images,
    },
    other: { "twitter:player:stream:content_type": "video/mp4" },
  };
}

export const officeHours = {
  opens: "08:00",
  closes: "17:00",
  label: "8 a.m. to 5 p.m.",
};

export const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: brand,
  url: `${siteUrl}/`,
  image: poster,
  logo: `${siteUrl}/horizon/future-transportation-header.webp`,
  telephone: "+1-612-888-9966",
  email: "info@futrans.us",
  address: {
    "@type": "PostalAddress",
    streetAddress: "151 Silver Lake Rd NW",
    addressLocality: "St Paul",
    addressRegion: "MN",
    postalCode: "55112",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 45.0519,
    longitude: -93.2208,
  },
  areaServed: counties.map(({ name, slug }) => ({
    "@type": "AdministrativeArea",
    name: `${name}, Minnesota`,
    url: `${siteUrl}/locations/${slug}`,
  })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: officeHours.opens,
    closes: officeHours.closes,
  },
};

const { streetAddress, addressLocality, addressRegion, postalCode } = business.address;
export const addressLines = [streetAddress, `${addressLocality}, ${addressRegion} ${postalCode}`];
