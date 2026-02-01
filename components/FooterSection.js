import styles from "../styles/Home.module.css";

export default function FooterSection({ title }) {
  return (
    <footer className={styles.footer}>
      <p>&copy; {new Date().getFullYear()} {title}. All rights reserved.</p>
    </footer>
  );
}
