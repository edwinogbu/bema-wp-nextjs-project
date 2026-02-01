// components/CurrencyConverter.js
import styles from "../styles/CurrencyConverter.module.css";

export default function CurrencyConverter({
  usdAmount,
  ngnAmount,
  converting,
  convertError,
  onUsdChange,
  onConvert,
  onReset,
}) {
  return (
    <section id="converter" className={styles.layout}>
      {/* LEFT – FUNCTIONAL FORM */}
      <div className={styles.formCard}>
        <h2 className={styles.title}>USD → NGN Converter</h2>
        <p className={styles.subtitle}>
          Convert United States Dollars (USD) to Nigerian Naira (NGN) using
          real-time exchange data.
        </p>

        {ngnAmount !== null && (
          <p className={styles.result}>
            {usdAmount} USD ={" "}
            <strong>{ngnAmount.toLocaleString()} NGN</strong>
          </p>
        )}

        {convertError && (
          <p className={styles.error}>{convertError}</p>
        )}

        <div className={styles.form}>
          <input
            type="number"
            value={usdAmount}
            onChange={(e) => onUsdChange(e.target.value)}
            placeholder="Enter amount in USD"
            className={styles.input}
          />

          <div className={styles.buttonRow}>
            <button
              onClick={onConvert}
              disabled={converting}
              className={styles.primaryButton}
            >
              {converting ? "Converting..." : "Convert"}
            </button>

            <button
              onClick={onReset}
              disabled={converting}
              className={styles.secondaryButton}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT – VISUAL + EXPLANATION */}
      <div className={styles.infoCard}>
        <div className={styles.visual}>
          <span>Currency API</span>
        </div>

        <h4>What this feature demonstrates</h4>
        <ul>
          <li>External API integration</li>
          <li>Async state handling in React</li>
          <li>Reusable, isolated component design</li>
          <li>Error handling and UI feedback</li>
          <li>Responsive layout principles</li>
        </ul>

        <p className={styles.note}>
          This module showcases a real-world currency conversion flow,
          highlighting frontend architecture and API communication.
        </p>
      </div>
    </section>
  );
}
