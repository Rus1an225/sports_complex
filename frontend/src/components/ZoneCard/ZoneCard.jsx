import styles from './ZoneCard.module.css';

const ZoneCard = ({ zone, onBook }) => {
    const isBusy = zone.status === 'занято';

    return (
        <div className={styles.card}>
        <h3 className={styles.zoneName}>{zone.zone_name}</h3>
        <p className={styles.infoText}><strong>Вид спорта:</strong> {zone.sport_type}</p>
        <p className={styles.infoText}><strong>Размещение:</strong> {zone.placement}</p>
        
        <div className={`${styles.statusBadge} ${isBusy ? styles.statusBusy : styles.statusAvailable}`}>
            {isBusy ? '● Арендовано' : '● Свободно'}
        </div>
        
        <button
            onClick={() => onBook(zone.id)}
            disabled={isBusy}
            className={`${styles.bookButton} ${isBusy ? styles.bookButtonDisabled : ''}`}
        >
            {isBusy ? 'Мест нет' : 'Арендовать площадку'}
        </button>
        </div>
    );
};

export default ZoneCard;