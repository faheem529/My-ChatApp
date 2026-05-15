function ThemeToggle({ theme, onToggleTheme }) {
  return (
    <button className="floating-theme-toggle text-button" type="button" onClick={onToggleTheme}>
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  );
}

export default ThemeToggle;
