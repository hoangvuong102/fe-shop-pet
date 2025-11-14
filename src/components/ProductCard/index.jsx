import styles from './ProductCard.module.scss';

export default function ProductCard({ image, name }) {
    return (
        <div className={styles['wrapper']}>
            <div className={styles['image-wrapper']}>
                <img src={image} alt={name} className={styles['image']} />
                <i className="fa-solid fa-angel fa-xl"></i>
            </div>

            <h3 className={styles['name']}>{name}</h3>

            <div className={styles['bottom-icon']}>
                <i className="fa-solid fa-tree fa-lg"></i>
            </div>
        </div>
    );
}
