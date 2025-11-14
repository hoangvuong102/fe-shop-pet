import styles from './Home.module.scss';

import HeroSlider from '../../components/HeroSlider';
import ProductCard from '../../components/ProductCard';
import ExoticSection from '../../components/ExoticSection';

import so4 from '@/assets/images/so4.jpg';
import so5 from '@/assets/images/so5.jpg';
import so6 from '@/assets/images/so6.jpg';

import so17 from '@/assets/images/so17.jpg';
import so18 from '@/assets/images/so18.jpg';
import so19 from '@/assets/images/so19.jpg';
import so20 from '@/assets/images/so20.jpg';
import so21 from '@/assets/images/so21.jpg';

const productData = [
    { id: 17, image: so17, name: 'Green Iguana' },
    { id: 18, image: so18, name: 'Fire Skink' },
    { id: 19, image: so19, name: 'Millipede' },
    { id: 20, image: so20, name: 'Turtle Baby' },
    { id: 21, image: so21, name: 'Snake Morph' },
];

export const Home = () => {
    return (
        <div className={styles['wrapper']}>

            <HeroSlider />

            {/* BLOCK TOP 3 PRODUCTS */}
            <div className={styles['section']}>
                <div className={styles['topProducts']}>
                    <ProductCard image={so4} name="Pacman frog" />
                    <ProductCard image={so5} name="Crested gecko" />
                    <ProductCard image={so6} name="Cornsnake" />
                </div>
            </div>

            {/* EXOTIC SECTION */}
            <div className={styles['section']}>
                <ExoticSection title="SIÊU THÚ" products={productData} />
            </div>

        </div>
    );
};
