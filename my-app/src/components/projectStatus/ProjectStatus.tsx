import styles from "./projectStatus.module.css";

export type ProjectStatusType = "completed" | "in-progress" | "on-hold";

type ProjectStatusProps = {
  status: ProjectStatusType;
};

const statusLabels: Record<ProjectStatusType, string> = {
  completed: "Completed",
  "in-progress": "In progress",
  "on-hold": "On hold",
};

const statusClasses: Record<ProjectStatusType, string> = {
  completed: styles.completed,
  "in-progress": styles.inProgress,
  "on-hold": styles.onHold,
};

export default function ProjectStatus({ status }: ProjectStatusProps) {
  return (
    <span className={`${styles.status} ${statusClasses[status]}`}>
      <span className={styles.statusDot} aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}