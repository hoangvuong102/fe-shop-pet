import React from 'react';
import styles from './Product.module.scss';
import ProductGrid from '../../components/ProductGrid';

import so7 from '@/assets/images/so7.jpg';
import so8 from '@/assets/images/so8.jpg';
import so9 from '@/assets/images/so9.jpg';
import so10 from '@/assets/images/so10.jpg';
import so11 from '@/assets/images/so11.jpg';
import so12 from '@/assets/images/so12.jpg';
import so13 from '@/assets/images/so13.jpg';
import so14 from '@/assets/images/so14.jpg';
import so15 from '@/assets/images/so15.jpg';
import so16 from '@/assets/images/so16.jpg';
import so17 from '@/assets/images/so17.jpg';
import so18 from '@/assets/images/so18.jpg';
import so19 from '@/assets/images/so19.jpg';
import so20 from '@/assets/images/so20.jpg';
import so21 from '@/assets/images/so21.jpg';
import so22 from '@/assets/images/so22.jpg';
import so23 from '@/assets/images/so23.jpg';
import so24 from '@/assets/images/so24.jpg';
import so25 from '@/assets/images/so25.jpg';
import so26 from '@/assets/images/so26.jpg';
import so27 from '@/assets/images/so27.jpg';

const products = [
    { id: 1, image: so7, name: 'Gecko Tangerine', price: 900000 },
    { id: 2, image: so8, name: 'Gecko Snow', price: 900000 },
    { id: 3, image: so9, name: 'Gecko Dream Sicle', price: 900000 },
    { id: 4, image: so10, name: 'Kingsnake Albino', price: 5500000 },
    { id: 5, image: so11, name: 'Cornsnake Red', price: 2500000 },
    { id: 6, image: so12, name: 'Blue Tongue Skink', price: 7500000 },
    { id: 7, image: so13, name: 'Pacman Frog', price: 800000 },
    { id: 8, image: so14, name: 'Crested Gecko', price: 900000 },
    { id: 9, image: so15, name: 'Bearded Dragon', price: 4500000 },
    { id: 10, image: so16, name: 'Tree Frog', price: 600000 },
    { id: 11, image: so17, name: 'Axolotl', price: 1500000 },
    { id: 12, image: so18, name: 'Tarantula', price: 1000000 },
    { id: 13, image: so19, name: 'Hermit Crab', price: 500000 },
    { id: 14, image: so20, name: 'Scorpion', price: 850000 },
    { id: 15, image: so21, name: 'Snake High White', price: 5500000 },
    { id: 16, image: so22, name: 'Leopard Gecko', price: 950000 },
    { id: 17, image: so23, name: 'Green Iguana', price: 2200000 },
    { id: 18, image: so24, name: 'Fire Skink', price: 1200000 },
    { id: 19, image: so25, name: 'Millipede', price: 300000 },
    { id: 20, image: so26, name: 'Turtle Baby', price: 650000 },
    { id: 21, image: so27, name: 'Snake Morph', price: 6000000 },
];

export default function Product() {
    return (
        <div className={styles['container']}>
            <aside className={styles['sidebar']}>
                <h3 className={styles['title']}>Danh mục</h3>
                <ul>
                    <li>Kiến</li>
                    <li>Côn trùng & Chân khớp</li>
                    <li>Bò sát</li>
                    <li>Lưỡng cư</li>
                    <li>Phụ kiện</li>
                </ul>
            </aside>

            <main className={styles['main']}>
                <ProductGrid title="Tất cả sản phẩm" products={products} />
            </main>
        </div>
    );
}
