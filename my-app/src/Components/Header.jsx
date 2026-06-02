import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <header style={{
      backgroundColor: isDark ? '#333' : '#fff',
      color: isDark ? '#fff' : '#333',
      padding: '20px',
      transition: 'all 0.3s'
    }}>
      <h1>Мое приложение</h1>
      <button onClick={toggleTheme}>
        {isDark ? '☀️ Светлая тема' : '🌙 Темная тема'}
      </button>
    </header>
  );
};
// where commit?
export default Header;