function Avatar({ name, color, isCurrentUser = false }) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || '?';

  return (
    <span
      className={`avatar ${isCurrentUser ? 'avatar-current' : ''}`}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {initial}
    </span>
  );
}

export default Avatar;
