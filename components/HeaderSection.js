import Image from "next/image";
import Link from "next/link";
import styles from "../styles/HeaderSection.module.css";

export default function HeaderSection({ settings }) {
  return (
    <header className={styles.topHeader}>
      <div className={styles.navBar}>
        <div className={styles.logo}>
          <Image
            src="/assets/images/bema2.png"
            alt="Bema Integrated Services Ltd"
            width={140}
            height={40}
            priority
          />
        </div>

        <nav className={styles.navLinks}>
          <Link href="/">Home</Link>
          <Link href="/posts">Blog</Link>
          <Link href="/currency">Currency</Link>
          <Link href="/custom-name">Custom Name</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>

      <div className={styles.hero}>
        <h1>{settings.title}</h1>
        <p>{settings.description}</p>

        <div className={styles.nameSlider}>
          <div className={styles.slideTrack}>
            <span>Built by Edwin Ogbu — Bema Technical Assessment</span>
            <span>Built by Edwin Ogbu — Bema Technical Assessment</span>
            <span>Built by Edwin Ogbu — Bema Technical Assessment</span>
          </div>
        </div>
      </div>
    </header>
  );
}

