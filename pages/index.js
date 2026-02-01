import React, { useState, useEffect } from "react";
import { fetchGeneralSettings } from "../lib/api/graphql";
import HeaderSection from "../components/HeaderSection";
import FooterSection from "../components/FooterSection";
import styles from "../styles/Home.module.css";
import AboutSection from "../components/AboutSection";

export default function Home() {
  const [settings, setSettings] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try {
        const siteSettings = await fetchGeneralSettings();
        setSettings(siteSettings);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  if (loading) return <div className={styles.container}><p>Loading...</p></div>;

  return (
    <div className={styles.container}>
      <HeaderSection settings={settings} />

      <main className={styles.section}>
        <h2>Welcome to the Bema Technical Assessment</h2>
        <p>This is the home page. Navigate to the other pages using the menu above.</p>

        <AboutSection />
    
      </main>

      <FooterSection title={settings.title} />
    </div>
  );
}
