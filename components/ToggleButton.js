// components/ToggleButton.js
import React from "react";
import styles from "../styles/HomeComponents.module.css";

export default function ToggleButton({ onClick, label }) {
  return (
    <button onClick={onClick} className={styles.button}>
      {label}
    </button>
  );
}

