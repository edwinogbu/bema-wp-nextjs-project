import React, { useState, useEffect } from "react";
import HeaderSection from "../components/HeaderSection";
import AboutSection from "../components/AboutSection";
import { fetchGeneralSettings } from "../lib/api/graphql";
import FooterSection from "../components/FooterSection";
import styles from "../styles/Home.module.css";

export default function AboutPage() {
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
        <AboutSection />
      </main>

      <FooterSection title={settings.title} />
    </div>
  );
}

