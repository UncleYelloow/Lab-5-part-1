import styles from "./layout.module.css";
import Link from "next/link";

export default function Layout({ children, home }) {
  return (
    <div className={styles.container}>
      <header>
        {home ? <h1>My Blog</h1> : <Link href="/">← Back to home</Link>}
      </header>

      <main>{children}</main>
    </div>
  );
}
