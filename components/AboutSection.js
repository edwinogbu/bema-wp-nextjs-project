import Image from "next/image";
import styles from "../styles/AboutSection.module.css";

export default function AboutSection() {
  return (
    <section id="about" className={styles.layout}>
      {/* LEFT – MAIN CONTENT */}
      <div className={styles.content}>
        <h2 className={styles.title}>About This Project</h2>

        <p>
          This project demonstrates a modern frontend architecture using
          <strong> Next.js</strong> and{" "}
          <strong>WordPress as a Headless CMS</strong>, with a strong focus on
          performance, scalability, and clean API-driven content delivery.
        </p>

        <p>
          Content is consumed via <strong>WPGraphQL</strong>, enabling efficient
          retrieval and rendering of dynamic blog data, while additional modules
          such as currency conversion showcase real-world API integration and
          asynchronous state handling.
        </p>

        <p>
          Built as part of a technical assessment for{" "}
          <strong>Bema Integrated Services Ltd</strong>, this solution highlights
          frontend engineering fundamentals, component-driven design, and
          maintainable UI architecture.
        </p>

        <div className={styles.author}>
          <span>Built by</span>
          <strong> Edwin Ogbu</strong>
        </div>
      </div>

      {/* RIGHT – PHOTO + VISUAL + STACK */}
      <div className={styles.sideCard}>
        {/* AUTHOR PHOTO */}
        <div className={styles.authorPhotoWrapper}>
        
           <Image
                  src="/assets/images/passport-eddy.png"
                   alt="Edwin Ogbu"
                  className={styles.authorPhoto}
                  width={140}
                  height={40}
                  priority
                />
        </div>

        <div className={styles.visual}>
          <span>Frontend Architecture</span>
        </div>

        <h4>Technology Stack</h4>
        <ul>
          <li>Next.js (React)</li>
          <li>WordPress (Headless CMS)</li>
          <li>WPGraphQL</li>
          <li>REST & GraphQL APIs</li>
          <li>CSS Modules (Responsive Design)</li>
        </ul>

        <p className={styles.note}>
          The architecture emphasizes separation of concerns, reusable
          components, and clean data flow between the frontend and backend
          services.
        </p>
      </div>
    </section>
  );
}
