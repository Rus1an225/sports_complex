const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'sports_complex_db',
    password: 'postgres',
    port: 5432,
    });

    app.post('/api/auth/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Заполните все поля!' });

    try {
        const userCheck = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        if (userCheck.rows.length > 0) return res.status(400).json({ error: 'Логин занят!' });

        await pool.query(
        'INSERT INTO users (username, password, role, bonus_points) VALUES ($1, $2, \'user\', 300)',
        [username, password]
        );
        res.status(201).json({ success: true, message: 'Регистрация успешна!' });
    } catch (err) {
        console.error('!!! ОШИБКА РЕГИСТРАЦИИ:', err); // Показывает ошибку в консоли ноды
        res.status(500).json({ error: err.message }); // Выведет ошибку прямо на фронтенд!
    }
    });

    app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Заполните все поля!' });

    try {
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        if (result.rows.length === 0) return res.status(400).json({ error: 'Пользователь не найден!' });

        const user = result.rows[0];
        if (user.password !== password) return res.status(400).json({ error: 'Неверный пароль!' });

        res.json({ success: true, userId: user.id, username: user.username });
    } catch (err) {
        console.error('!!! ОШИБКА ВХОДА:', err); // Показывает ошибку в консоли ноды
        res.status(500).json({ error: err.message }); // Выведет ошибку прямо на фронтенд!
    }
    });

    app.get('/api/zones', async (req, res) => {
    const { sport } = req.query;
    try {
        let queryText = 'SELECT * FROM sports_zones';
        let params = [];
        if (sport && sport !== 'Все') {
        queryText += ' WHERE sport_type = $1';
        params.push(sport);
        }
        queryText += ' ORDER BY id ASC';
        const result = await pool.query(queryText, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
    });

    app.patch('/api/zones/:id/book', async (req, res) => {
    const zoneId = req.params.id;
    const { userId, date, time } = req.body;
    if (!userId) return res.status(401).json({ error: 'Авторизуйтесь!' });

    try {
        await pool.query('BEGIN');
        const zoneCheck = await pool.query('SELECT status FROM sports_zones WHERE id = $1', [zoneId]);
        if (zoneCheck.rows.length === 0) {
        await pool.query('ROLLBACK');
        return res.status(404).json({ error: 'Не найдено' });
        }
        if (zoneCheck.rows[0].status === 'занято') {
        await pool.query('ROLLBACK');
        return res.status(400).json({ error: 'Занято!' });
        }
        await pool.query('UPDATE sports_zones SET status = \'занято\' WHERE id = $1', [zoneId]);
        await pool.query(
        'INSERT INTO bookings (user_id, zone_id, booking_date, booking_time, status) VALUES ($1, $2, $3, $4, \'Подтверждено\')',
        [userId, zoneId, date || '2026-05-18', time || '19:00:00']
        );
        await pool.query('COMMIT');
        res.json({ success: true });
    } catch (err) {
        await pool.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ error: err.message });
    }
    });

    app.patch('/api/admin/zones/:id/release', async (req, res) => {
    const zoneId = req.params.id;

    try {
        await pool.query('BEGIN');
        await pool.query('UPDATE sports_zones SET status = \'свободно\' WHERE id = $1', [zoneId]);
        await pool.query('DELETE FROM bookings WHERE zone_id = $1', [zoneId]);
        await pool.query('COMMIT');
        res.json({ success: true, message: 'Площадка успешно освобождена админом!' });
    } catch (err) {
        await pool.query('ROLLBACK');
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/users/:userId/bookings', async (req, res) => {
    const { userId } = req.params;

    try {
        const queryText = `
        SELECT b.id, b.booking_date, b.booking_time, b.status, z.zone_name, z.sport_type 
        FROM bookings b
        JOIN sports_zones z ON b.zone_id = z.id
        WHERE b.user_id = $1
        ORDER BY b.id DESC
        `;
        
        const result = await pool.query(queryText, [userId]);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

    const PORT = 5000;
    app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});