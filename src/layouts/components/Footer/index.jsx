import styles from './Footer.module.scss';
import { Link } from 'react-router-dom';
import logo from '@/assets/images/logo2.png';

const Footer = () => {
    return (
        <footer className={styles['footer']}>

            {/* --- WRAPPER 3 - 7 LAYOUT --- */}
            <div className={styles['wrapper']}>

                {/* === LEFT: 30% === */}
                <div className={styles['left']}>
                    <Link to="/" className={styles['logoLink']}>
                        <img src={logo} alt="Logo" className={styles['logo']} />
                    </Link>

                    <p><strong>Địa chỉ:</strong> 30 đường số 266, Phường 06, Quận 8, TP. Hồ Chí Minh</p>
                    <p><strong>Điện thoại:</strong> 0779 13 07 93</p>
                    <p><strong>Email:</strong> hacteexoticzone@gmail.com</p>

                    <div className={styles['socials']}>
                        <a href="#"><i className="fa-brands fa-facebook"></i></a>
                        <a href="#"><i className="fa-brands fa-shopify"></i></a>
                        <a href="#"><i className="fa-solid fa-comments"></i></a>
                        <a href="#"><i className="fa-brands fa-instagram"></i></a>
                    </div>
                </div>

                {/* === RIGHT: 70% === */}
                <div className={styles['right']}>
                    <h3>Nhận tin khuyến mãi từ cửa hàng</h3>

                    <div className={styles['promoBox']}>
                        <input type="email" placeholder="Email của bạn" />
                        <button>Đăng ký</button>
                    </div>
                </div>

            </div>

            {/* COPYRIGHT */}
            <div className={styles['bottom']}>
                © {new Date().getFullYear()} Night Fury Exotic Zone. All Rights Reserved.
            </div>

        </footer>
    );
};

export default Footer;
