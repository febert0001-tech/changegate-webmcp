import Link from "next/link";
import styles from "./page.module.css";
import { ChangeGateWebMcp } from "./changegate-webmcp";

export default function Home() {
  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#console">Skip to control console</a>
      <main id="console" className={styles.main}><ChangeGateWebMcp /></main>
      <footer className={styles.footer}>
        <Link href="/refund-review.html">Open refund reconciliation</Link>
        <span>ChangeGate / 2026 WebMCP Challenge</span>
        <span>Synthetic ledger only · No real payments</span>
        <Link href="/merchant">Merchant workspace</Link>
      </footer>
    </div>
  );
}
