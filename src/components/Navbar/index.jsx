import { Link } from 'react-router-dom';
import styles from './Navbar.module.scss';
const Navbar = () => {
    return (
        <div className={styles['wrapper']}>
            <Link className={styles['link']} to="/">
                Home
            </Link>
            <Link className={styles['link']} to="/about">
                About
            </Link>
            <Link className={styles['link']} to="/product">
                Product
            </Link>
            <Link className={styles['link']} to="/promotion">
                Promotion
            </Link>
            <Link className={styles['link']} to="/warranty">
                Warranty
            </Link>
            <Link className={styles['link']} to="/contact">
                Contact
            </Link>
        </div>
    );
};

export default Navbar;
