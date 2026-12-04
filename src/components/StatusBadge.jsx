import { STATUS } from '../lib/projects.js';

export default function StatusBadge({ status }) {
  const s = STATUS[status] ?? STATUS.repo;
  return (
    <span className={`status status-${status}`} title={s.hint}>
      {s.label}
    </span>
  );
}
