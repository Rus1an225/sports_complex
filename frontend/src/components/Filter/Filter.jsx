import styles from './Filter.module.css';

const Filter = ({ activeSport, setActiveSport }) => {
    const sports = ['Все', 'Футбол', 'Теннис', 'Баскетбол'];

    return (
        <div className={styles.filterContainer}>
        <h3 className={styles.title}>Выбрать вид спорта:</h3>
        <div className={styles.buttonGroup}>
            {sports.map((sport) => (
            <button
                key={sport}
                onClick={() => setActiveSport(sport)}
                className={`${styles.sportButton} ${activeSport === sport ? styles.activeButton : ''}`}
            >
                {sport}
            </button>
            ))}
        </div>
        </div>
    );
};

export default Filter;