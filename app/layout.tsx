import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata = {
  title: "DLH Carpentry | Australian carpentry concepts",
  description:
    "Explore timber design ideas and prepare a project brief in this DLH Carpentry prototype.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
