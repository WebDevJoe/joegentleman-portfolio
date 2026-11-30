import type { Metadata } from "next";

const URL = "https://joegentleman.co.uk/work/reconpass";
const DESC =
  "Adding the first battle pass to Operation: New Earth without adding a single HUD button, by nesting it inside the missions players already used.";

export const metadata: Metadata = {
  title: "New Earth Recon Pass",
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    title: "New Earth Recon Pass | Joe Gentleman",
    description: DESC,
    url: URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "New Earth Recon Pass | Joe Gentleman",
    description: DESC,
  },
};

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
