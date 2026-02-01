import React, { useState, useRef } from "react";
import styles from "../styles/HomeComponents.module.css";

/**
 * PostList - accordion-like post cards.
 * Expands a single card at a time (clicking one collapses the previous).
 *
 * @param {{posts: Array}} props
 */
export default function PostList({ posts }) {
  const [expandedIndex, setExpandedIndex] = useState(null);
  // refs to content elements so we can measure height if needed
  const contentRefs = useRef({});

  if (!posts || posts.length === 0) {
    return (
      <p className={styles.textCenter} style={{ color: "#6b7280" }}>
        No posts available.
      </p>
    );
  }

  const toggleExpand = (index) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
  };

  const getPlainText = (html) => {
    if (!html) return "";
    // create temporary element to strip HTML tags
    const div = typeof document !== "undefined" ? document.createElement("div") : null;
    if (div) {
      div.innerHTML = html;
      return div.textContent || div.innerText || "";
    }
    // server fallback: crude regex (not perfect but acceptable)
    return html.replace(/<[^>]+>/g, "");
  };

  return (
    <div className={styles.gridPosts}>
      {posts.map((post, index) => {
        const idKey = post.id || post.slug || index;
        const isExpanded = expandedIndex === index;

        // preview: plain-text truncated
        const previewLength = 180;
        const plain = getPlainText(post.content);
        const previewText =
          plain.length > previewLength ? plain.slice(0, previewLength).trim() + "…" : plain;

        return (
          <article key={idKey} className={styles.card} aria-expanded={isExpanded}>
            <header>
              <h3 className={styles.textIndigo} style={{ marginBottom: "0.5rem" }}>
                {post.title}
              </h3>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: "0.875rem",
                  marginBottom: "0.75rem",
                }}
              >
                {new Date(post.date).toLocaleDateString()} by{" "}
                <span style={{ fontWeight: "bold" }}>{post.author?.node?.name ?? "Unknown"}</span>
              </p>
            </header>

            <div
              // content container: collapsed when not expanded (shows previewText),
              // expanded when isExpanded (shows full HTML)
              ref={(el) => (contentRefs.current[index] = el)}
              className={`${styles.postContent} ${isExpanded ? styles.expanded : styles.collapsed}`}
              // if expanded render HTML, otherwise render plain text
              dangerouslySetInnerHTML={
                isExpanded ? { __html: post.content } : { __html: `<p>${escapeHtml(previewText)}</p>` }
              }
            />

            <div style={{ marginTop: "0.5rem", display: "flex", justifyContent: "flex-end" }}>
              <button
                onClick={() => toggleExpand(index)}
                aria-expanded={isExpanded}
                aria-controls={`post-content-${idKey}`}
                className={styles.button}
                id={`post-toggle-${idKey}`}
                style={{ padding: "0.5rem 1rem" }}
              >
                {isExpanded ? "Show Less" : "Read More"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Small helper to escape HTML for preview text (we already stripped tags above).
 * Keeps preview safe when injected via dangerouslySetInnerHTML.
 */
function escapeHtml(unsafe) {
  return unsafe
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}



