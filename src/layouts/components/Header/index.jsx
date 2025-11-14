import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaSearch } from 'react-icons/fa';
import styles from './Header.module.scss';
import Navbar from '../../../components/Navbar';

import logo from '@/assets/images/logo2.png';
import { useAuth } from '../../../context';

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <header className={styles['header']}>

            {/* ===== TOP BAR ===== */}
            {user === null ? (
                <div className={styles['topBar']}>
                    <div className={styles['topLeft']}></div>

                    <div className={styles['topRight']}>
                        <Link to="/login" className={styles['topLink']}>Đăng nhập</Link>
                        <span>|</span>
                        <Link to="/register" className={styles['topLink']}>Đăng ký</Link>
                    </div>
                </div>
            ) : (
                <div className={styles['topBar']}>
                    <div className={styles['topLeft']}></div>

                    <div className={styles['topRight']}>
                        <div className={styles['username']}>{user.username}</div>
                        <span>|</span>
                        <button className={styles['logout-btn']} onClick={logout}>
                            <i className="fa-solid fa-right-from-bracket"></i>
                            Logout
                        </button>
                    </div>
                </div>
            )}

            {/* ===== MIDDLE BAR ===== */}
            <div className={styles['middleBar']}>

                {/* SEARCH LEFT */}
                <div className={styles['search']}>
                    <input type="text" placeholder="Tìm kiếm sản phẩm..." />
                    <button>
                        <FaSearch />
                    </button>
                </div>

                {/* LOGO CENTER */}
                <div className={styles['logoContainer']}>
                    <Link to="/" className={styles['logoLink']}>
                        <img src={logo} alt="Logo" className={styles['logo']} />
                    </Link>
                </div>

                {/* CART + FLAG + HOTLINE RIGHT */}
                <div className={styles['actionRight']}>
                    <div className={styles['cart']}>
                        <FaShoppingCart />
                        <span className={styles['cartCount']}>0</span>
                    </div>

                    <div className={styles['language']}>
                        <img src="https://flagcdn.com/gb.svg" alt="EN" />
                        <img src="https://flagcdn.com/vn.svg" alt="VN" />
                    </div>

                    <span className={styles['hotline']}>HOTLINE: 0779 130 793</span>
                </div>
            </div>

            {/* ===== NAVBAR ===== */}
            <div className={styles['bottomBar']}>
                <Navbar />
            </div>

        </header>
    );
};

export default Header;
