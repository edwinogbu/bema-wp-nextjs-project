// components/CustomNameForm.js
import { useState } from "react";
import { submitName, getReversedName } from "../lib/api/customName";
import styles from "../styles/CustomForm.module.css";

export default function CustomNameForm() {
  const [name, setName] = useState("");
  const [reversed, setReversed] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setReversed("");

    try {
      await submitName(name);
      const data = await getReversedName();
      setReversed(data.reversed_name);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setName("");
    setReversed("");
    setError("");
    setLoading(false);
  }

  return (
    <section className={styles.transformerLayout} id="custom">
      {/* LEFT – FORM */}
      <div className={styles.formCard}>
        <h3 className={styles.title}>Custom Name Transformer</h3>
        <p className={styles.subtitle}>
          Enter a name and see it transformed using a backend-powered API flow.
        </p>

        {reversed && (
          <p className={styles.success}>
            Reversed Name: <strong>{reversed}</strong>
          </p>
        )}

        {error && <p className={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
            className={styles.input}
          />

          <div className={styles.buttonRow}>
            <button type="submit" disabled={loading} className={styles.button}>
              {loading ? "Processing..." : "Submit"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className={styles.buttonSecondary}
            >
              Reset
            </button>
          </div>
        </form>
      </div>

      {/* RIGHT – INFO / VISUAL */}
      <div className={styles.infoCard}>
        <div className={styles.imagePlaceholder}>
          <span>API Flow</span>
        </div>

        <h4>What this task demonstrates</h4>
        <ul>
          <li>Frontend → Backend API communication</li>
          <li>State management with React hooks</li>
          <li>Error handling & async operations</li>
          <li>Reusable component design</li>
          <li>Clean, responsive UI architecture</li>
        </ul>

        <p className={styles.note}>
          This component is part of a technical assessment showcasing integration
          between a Next.js frontend and a backend service.
        </p>
      </div>
    </section>
  );
}

