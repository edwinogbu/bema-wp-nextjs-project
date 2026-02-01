import React, { useState, useEffect } from "react";
import HeaderSection from "../components/HeaderSection";
import CustomNameForm from "../components/CustomNameForm";
import { fetchGeneralSettings } from "../lib/api/graphql";
import FooterSection from "../components/FooterSection";
import styles from "../styles/Home.module.css";

export default function CustomNamePage() {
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
        <h2 className={styles.headingCenter}>Custom Name Transformer</h2>
        <CustomNameForm />
      </main>

      <FooterSection title={settings.title} />
    </div>
  );
}
