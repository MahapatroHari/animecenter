
import type { Metadata } from "next";
import Link from "next/link"; 
import "./globals.css";
import styles from "./page.module.scss";

export const metadata: Metadata = {
  title: "Anime Center",
  description: "Live Headless Data Consumption Engine via Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className={styles.dashboardContainer}>
          <header className={styles.mainHeader}>
            <div className={styles.headerContent}>
              {}
              <Link href="/" className={styles.headerLink}>
                <h1>Anime Center</h1>
              </Link>
            </div>
          </header>
          
          {children}
        </div>
      </body>
    </html>
  );
}