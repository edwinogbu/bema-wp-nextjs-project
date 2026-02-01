import React, { useState, useEffect } from "react";
import HeaderSection from "../components/HeaderSection";
import CurrencyConverter from "../components/CurrencyConverter";
import { fetchGeneralSettings } from "../lib/api/graphql";
import { fetchEddSettings } from "../lib/api/edd";
import { convertCurrency } from "../lib/api/exchangeRate";
import FooterSection from "../components/FooterSection";
import styles from "../styles/Home.module.css";

export default function CurrencyPage() {
  const [settings, setSettings] = useState({ title: "", description: "" });
  const [currency, setCurrency] = useState("NGN");
  const [loading, setLoading] = useState(true);

  const [usdAmount, setUsdAmount] = useState("");
  const [ngnAmount, setNgnAmount] = useState(null);
  const [converting, setConverting] = useState(false);
  const [convertError, setConvertError] = useState("");

  async function handleConvert() {
    if (!usdAmount) return;
    setConvertError("");
    setConverting(true);
    setNgnAmount(null);

    try {
      const result = await convertCurrency({ amount: Number(usdAmount), from: "USD", to: "NGN" });
      setNgnAmount(result.convertedAmount);
    } catch (err) {
      console.error(err);
      setConvertError("Failed to convert currency. Please try again.");
    } finally {
      setConverting(false);
    }
  }

  useEffect(() => {
    async function init() {
      try {
        const siteSettings = await fetchGeneralSettings();
        setSettings(siteSettings);

        const eddCurrency = await fetchEddSettings();
        setCurrency(eddCurrency);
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
        <h2 className={styles.headingCenter}>Live Currency Converter</h2>
        <p>Store Currency: <strong>{currency}</strong></p>
        <CurrencyConverter
          usdAmount={usdAmount}
          ngnAmount={ngnAmount}
          converting={converting}
          convertError={convertError}
          onUsdChange={setUsdAmount}
          onConvert={handleConvert}
          onReset={() => { setUsdAmount(""); setNgnAmount(null); setConvertError(""); }}
        />
      </main>

      <FooterSection title={settings.title} />
    </div>
  );
}

