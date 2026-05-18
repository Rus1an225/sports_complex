import { useState, useEffect } from 'react';
import styles from './BookingList.module.css';

function BookingList() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const currentUserId = localStorage.getItem('userId');

    useEffect(() => {
        const fetchBookings = async () => {
        if (!currentUserId) {
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`http://localhost:5000/api/users/${currentUserId}/bookings`);
            const data = await response.json();

            if (response.ok && Array.isArray(data)) {
            setBookings(data);
            }
        } catch (err) {
            console.error('Ошибка при загрузке броней:', err);
        } finally {
            setLoading(false);
        }
        };

        fetchBookings();
    }, [currentUserId]);

    if (loading) {
        return <p style={{ textAlign: 'center', color: '#718096' }}>Загрузка ваших бронирований...</p>;
    }

    return (
        <div className={styles.container}>
        <h2 className={styles.title}>Мои забронированные площадки</h2>
        
        <div className={styles.list}>
            {bookings.length > 0 ? (
            bookings.map((item) => {
                const formattedDate = new Date(item.booking_date).toLocaleDateString('ru-RU');
                const formattedTime = item.booking_time ? item.booking_time.substring(0, 5) : '19:00';

                return (
                <div key={item.id} className={styles.bookingItem}>
                    <div className={styles.info}>
                    <h4>{item.zone_name} <span style={{ fontSize: '0.85rem', color: '#718096' }}>({item.sport_type})</span></h4>
                    <p>Дата: {formattedDate} | Время: {formattedTime}</p>
                    </div>
                    <div className={styles.status}>{item.status}</div>
                </div>
                );
            })
            ) : (
            <p style={{ color: '#a0aec0', textAlign: 'center', padding: '20px' }}>
                У вас пока нет active бронирований.
            </p>
            )}
        </div>
        </div>
    );
}

export default BookingList;