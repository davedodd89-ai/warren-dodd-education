import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.warrendoddeducation.co.uk"),
  title: {
    default: "Private Tutor in Stockport & Cheshire | Warren Dodd Education",
    template: "%s | Warren Dodd Education",
  },
  description:
    "Highly reviewed private tutor in Stockport, Wilmslow, Alderley Edge, Poynton and Cheshire. Warm, relationship-led one-to-one tuition and mentoring for ages 5-14, from a qualified primary teacher.",
  openGraph: {
    title: "Private Tutor in Stockport & Cheshire | Warren Dodd Education",
    description:
      "Highly reviewed private tutor in Stockport, Wilmslow, Alderley Edge, Poynton and Cheshire. Warm, relationship-led one-to-one tuition and mentoring for ages 5-14, from a qualified primary teacher.",
    url: "https://www.warrendoddeducation.co.uk",
    siteName: "Warren Dodd Education",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Warren Dodd Education",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Tutor in Stockport & Cheshire | Warren Dodd Education",
    description:
      "Highly reviewed private tutor in Stockport, Wilmslow, Alderley Edge, Poynton and Cheshire. Warm, relationship-led one-to-one tuition and mentoring for ages 5-14, from a qualified primary teacher.",
    images: ["/opengraph-image.png"],
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Warren Dodd Education",
  description:
    "Highly reviewed, relationship-led private tuition and mentoring for children aged 5-14 in Stockport, Wilmslow, Alderley Edge, Poynton and Cheshire. Warm, engaging, high-quality one-to-one teaching from a current primary teacher, Teaching and Learning Coach and psychology graduate, daytime and after school. Families consistently praise how understood, confident and engaged their children become.",
  url: "https://www.warrendoddeducation.co.uk",
  logo: "https://www.warrendoddeducation.co.uk/icon.png",
  image: "https://www.warrendoddeducation.co.uk/opengraph-image.png",
  telephone: "+447404510082",
  email: "warrendoddeducation@outlook.com",
  founder: { "@type": "Person", name: "David Dodd" },
  areaServed: ["Stockport", "Wilmslow", "Alderley Edge", "Poynton", "Cheshire"].map(
    (name) => ({ "@type": "Place", name }),
  ),
  sameAs: [
    "https://www.facebook.com/p/Warren-Dodd-Education-61560997569040/",
    "https://www.instagram.com/warrendoddeducation/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}