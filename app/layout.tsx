import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: "DLH Carpentry | Australian carpentry prototype",
  description:
    "Explore proposed carpentry services, concept images and a demo quote form for DLH Carpentry.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
