import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        window.location.reload(); 
    };

    return (
        <header className={styles.header}>
        <h1 className={styles.logo}>
            🏆 СК "Олимп" — Онлайн Аренда
        </h1>
        <nav className={styles.nav}>
            <Link to="/" className={styles.link}>Каталог</Link>
            <Link to="/bookings" className={styles.link}>Мои бронирования</Link>
            <button onClick={handleLogout} className={styles.logoutButton}>
            Выйти
            </button>
        </nav>
        </header>
    );
};

export default Header;