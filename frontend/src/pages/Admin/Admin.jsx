import { useState, useEffect } from 'react';
import styles from './Admin.module.css';

function Admin() {
    const [zones, setZones] = useState([]);

    useEffect(() => {
        fetch('http://localhost:5000/api/zones')
        .then((res) => res.json())
        .then((data) => setZones(data))
        .catch((err) => console.error(err));
    }, []);

    const handleRelease = async (zoneId) => {
        try {
        const response = await fetch(`http://localhost:5000/api/admin/zones/${zoneId}/release`, {
            method: 'PATCH'
        });
        const data = await response.json();

        if (response.ok) {
            alert(data.message);
            setZones(zones.map(z => z.id === zoneId ? { ...z, status: 'свободно' } : z));
        } else {
            alert(data.error);
        }
        } catch (err) {
        console.error(err);
        alert('Ошибка при связи с сервером');
        }
    };

    return (
        <div className={styles.adminContainer}>
        <h2 className={styles.title}>🛠️ Панель Администратора (Управление кортами)</h2>
        <table className={styles.table}>
            <thead>
            <tr>
                <th className={styles.th}>ID</th>
                <th className={styles.th}>Название зоны</th>
                <th className={styles.th}>Вид спорта</th>
                <th className={styles.th}>Статус</th>
                <th className={styles.th}>Действие</th>
            </tr>
            </thead>
            <tbody>
            {zones.map((zone) => (
                <tr key={zone.id}>
                <td className={styles.td}>{zone.id}</td>
                <td className={styles.td}>{zone.zone_name}</td>
                <td className={styles.td}>{zone.sport_type}</td>
                <td className={styles.td}>
                    <span className={zone.status === 'свободно' ? styles.statusFree : styles.statusBusy}>
                    {zone.status}
                    </span>
                </td>
                <td className={styles.td}>
                    {zone.status === 'занято' ? (
                    <button onClick={() => handleRelease(zone.id)} className={styles.releaseBtn}>
                        Освободить корт
                    </button>
                    ) : (
                    <span style={{ color: '#a0aec0', fontSize: '0.9rem' }}>—</span>
                    )}
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    );
}

export default Admin;