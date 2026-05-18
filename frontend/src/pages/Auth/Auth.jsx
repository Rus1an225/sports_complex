import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Auth.module.css';

function Auth() {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!username.trim() || !password.trim()) {
        alert('Заполните все поля!');
        return;
        }

        const url = isRegisterMode 
        ? 'http://localhost:5000/api/auth/register' 
        : 'http://localhost:5000/api/auth/login';

        try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();

        if (response.ok) {
            if (isRegisterMode) {
            alert(data.message);
            setIsRegisterMode(false);
            setPassword('');
            } else {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userId', data.userId); // Сохраняем реальный id юзера
            localStorage.setItem('username', data.username);
            navigate('/');
            window.location.reload();
            }
        } else {
            alert(data.error);
        }
        } catch (err) {
        console.error(err);
        alert('Ошибка соединения с сервером');
        }
    };

    return (
        <div className={styles.authContainer}>
        <h2 className={styles.title}>
            {isRegisterMode ? 'Регистрация в СК "Олимп"' : 'Вход в спорт-комплекс'}
        </h2>
        
        <form onSubmit={handleSubmit} className={styles.form}>
            <input 
            type="text" 
            placeholder="Логин" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className={styles.inputField}
            />
            <input 
            type="password" 
            placeholder="Пароль" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.inputField}
            />
            <button type="submit" className={styles.submitButton}>
            {isRegisterMode ? 'Зарегистрироваться' : 'Войти'}
            </button>
        </form>

        <p style={{ marginTop: '20px', color: '#718096', fontSize: '0.9rem' }}>
            {isRegisterMode ? 'Уже есть аккаунт?' : 'Впервые у нас?'} {' '}
            <span 
            onClick={() => {
                setIsRegisterMode(!isRegisterMode);
                setUsername('');
                setPassword('');
            }} 
            style={{ color: '#3498db', cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}
            >
            {isRegisterMode ? 'Войти' : 'Создать аккаунт'}
            </span>
        </p>
        </div>
    );
}

export default Auth;