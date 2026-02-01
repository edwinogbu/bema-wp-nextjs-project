import React, { useState, useEffect } from "react";
import { fetchPosts, fetchGeneralSettings } from "../lib/api/graphql";
import HeaderSection from "../components/HeaderSection";
import PostList from "../components/PostList";
import ToggleButton from "../components/ToggleButton";
import FooterSection from "../components/FooterSection";
import styles from "../styles/Home.module.css";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [settings, setSettings] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function init() {
      try {
        const postsData = await fetchPosts();
        const sortedPosts = postsData.sort((a, b) => new Date(b.date) - new Date(a.date));
        setPosts(sortedPosts);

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

  const displayedPosts = showAll ? posts : posts.slice(0, 3);

  return (
    <div className={styles.container}>
      <HeaderSection settings={settings} />

      <main className={styles.section}>
        <h2 className={styles.headingCenter}>Blog Posts</h2>
        <div style={{ textAlign: "right", marginBottom: "1rem" }}>
          <ToggleButton
            onClick={() => setShowAll(!showAll)}
            label={showAll ? "Show 3 Latest" : "Show All"}
          />
        </div>
        <PostList posts={displayedPosts} />
      </main>

      <FooterSection title={settings.title} />
    </div>
  );
}

