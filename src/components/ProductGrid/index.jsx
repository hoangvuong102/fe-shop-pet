import styles from './ProductGrid.module.scss';

export default function ProductGrid({ title, products }) {
    return (
        <div className={styles['wrapper']}>
            {title && <h2 className={styles['title']}>{title}</h2>}

            <div className={styles['grid']}>
                {products.map((p) => (
                    <div key={p.id} className={styles['card']}>
                        <img src={p.image} alt={p.name} className={styles['image']} />
                        <h3 className={styles['name']}>{p.name}</h3>
                        <p className={styles['price']}>{p.price.toLocaleString('vi-VN')}₫</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
