import "./globals.css";

export const metadata = {
  title: "Pie Haven | Artisanal Pie Recipes",
  description: "Discover artisan-quality pie recipes with step-by-step guidance, tips, and seasonal inspiration."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
