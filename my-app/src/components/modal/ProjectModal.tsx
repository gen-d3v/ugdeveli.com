import styles from "./projectModal.module.css";
import { motion } from "motion/react";
import ProjectStatus, { type ProjectStatusType } from "../projectStatus/Projectstatus";

type ProjectSection = {
  title: string;
  content: string;
};

type ProjectModalProps = {
  project: {
    id: string | undefined;
    title: string;
    technologies: string[];
    status: ProjectStatusType
    nda?: boolean;
    repositoryUrl?: string;
    demoUrl?: string;
      sections: ProjectSection[];

  };
  onClose: () => void;
};

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  return (
    <motion.div
      className={styles.modalBackdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        layoutId={`project-${project.id}`}
        className={styles.projectModal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className={styles.closeButton}
          type="button"
          aria-label="Projectvenster sluiten"
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>

        <header className={styles.modalHeader}>
          <ProjectStatus status={project.status} />

          <div className={styles.titleRow}>
            <h2 id="project-modal-title">
              {project.title}
            </h2>

            <div className={styles.techStack}>
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className={styles.techTag}
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </header>

       <div className={styles.modalBody}>
  {project.sections.map((section) => (
    <section
      key={section.title}
      className={styles.projectSection}
    >
      <h3 className={styles.sectionTitle}>
        {section.title}
      </h3>

      <p className={styles.projectDescription}>
        {section.content}
      </p>
    </section>
  ))}
</div>

            {(project.nda || project.repositoryUrl || project.demoUrl) && (
                  <footer className={styles.modalFooter}>
            {project.nda ? (
              <div className={styles.ndaNotice}>
                <strong>Private repository</strong>
                <span>
                  Source code unavailable due to a non-disclosure agreement.
                </span>
              </div>
            ) : (
              <div className={styles.projectLinks}>
                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source code ↗
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo ↗
                  </a>
                 )}
                </div>
              )}
            </footer>
          )}
      </motion.section>
    </motion.div>
  );
}