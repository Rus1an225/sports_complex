import { useState, useEffect } from 'react';
import Filter from '../../components/Filter/Filter';
import ZoneCard from '../../components/ZoneCard/ZoneCard';
import styles from './Catalog.module.css';

function Catalog() {
    const [zones, setZones] = useState([]);
    const [activeSport, setActiveSport] = useState('Все');

    useEffect(() => {
        fetch(`http://localhost:5000/api/zones?sport=${activeSport}`)
        .then((res) => res.json())
        .then((data) => setZones(data))
        .catch((err) => console.error('Ошибка загрузки данных:', err));
    }, [activeSport]);

    const handleBookZone = async (zoneId) => {
        const currentUserId = localStorage.getItem('userId') || 1;

        try {
        const response = await fetch(`http://localhost:5000/api/zones/${zoneId}/book`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
            userId: Number(currentUserId),
            date: '2026-05-18',
            time: '19:00:00'
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert(data.message || 'Площадка успешно забронирована!');
            setZones(zones.map(z => z.id === zoneId ? { ...z, status: 'занято' } : z));
        } else {
            alert(data.error || 'Ошибка при бронировании');
        }
        } catch (err) {
        console.error(err);
        alert('Не удалось связаться с сервером');
        }
    };

    return (
        <div className={styles.catalogContainer}>
        <Filter activeSport={activeSport} setActiveSport={setActiveSport} />
        <div className={styles.grid}>
            {zones.length > 0 ? (
            zones.map((zone) => (
                <ZoneCard key={zone.id} zone={zone} onBook={handleBookZone} />
            ))
            ) : (
            <p style={{ color: '#718096' }}>Нет доступных площадок.</p>
            )}
        </div>
        </div>
    );
}

export default Catalog;