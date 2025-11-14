import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './AdminSideBar.module.scss';
import logo from '@/assets/images/logo2.png'; 

const AdminSlideBar = () => {
    const location = useLocation();

    // Nhóm menu chính
    const mainMenu = [
        { title: 'Dashboard', icon: 'fa-solid fa-chart-line', path: '/admin' },
    ];

    // Nhóm menu quản lý
    const manageMenus = [
        { title: 'Quản lý đăng nhập', icon: 'fa-solid fa-right-to-bracket', path: '/admin/login-manage' },
        { title: 'Quản lý thông tin cá nhân', icon: 'fa-solid fa-id-card', path: '/admin/profile' },
        { title: 'Quản lý sản phẩm', icon: 'fa-solid fa-boxes-stacked', path: '/admin/products' },
        { title: 'Quản lý người dùng', icon: 'fa-solid fa-user-group', path: '/admin/users' },
        { title: 'Quản lý kho', icon: 'fa-solid fa-warehouse', path: '/admin/inventory' },
        { title: 'Quản lý đơn hàng', icon: 'fa-solid fa-file-invoice-dollar', path: '/admin/orders' },
        { title: 'Quản lý quyền', icon: 'fa-solid fa-key', path: '/admin/permissions' },
        { title: 'Quản lý giảm giá', icon: 'fa-solid fa-percent', path: '/admin/discounts' },
        { title: 'Quản lý vai trò', icon: 'fa-solid fa-user-shield', path: '/admin/roles' },
        { title: 'Quản lý tài khoản', icon: 'fa-solid fa-user-gear', path: '/admin/accounts' },
    ];

    return (
        <div className={styles['sidebar']}>
            {/* --- Logo --- */}
            <div className={styles['logo-section']}>
                <div className={styles['logo-link']}>
                    <img src={logo} alt="Admin Logo" className={styles['logo']} />
                    <span className={styles['brand-name']}>Admin</span>
                </div>
            </div>

            {/* --- Dashboard --- */}
            <div className={styles['menu-group']}>
                <h4 className={styles['group-title']}>Tổng quan</h4>
                <ul className={styles['menu-list']}>
                    {mainMenu.map((item, index) => (
                        <li
                            key={index}
                            className={`${styles['menu-item']} ${
                                location.pathname === item.path ? styles['active'] : ''
                            }`}
                        >
                            <Link to={item.path}>
                                <i className={item.icon}></i>
                                <span>{item.title}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* --- Quản lý --- */}
            <div className={styles['menu-group']}>
                <h4 className={styles['group-title']}>Quản lý hệ thống</h4>
                <ul className={styles['menu-list']}>
                    {manageMenus.map((item, index) => (
                        <li
                            key={index}
                            className={`${styles['menu-item']} ${
                                location.pathname === item.path ? styles['active'] : ''
                            }`}
                        >
                            <Link to={item.path}>
                                <i className={item.icon}></i>
                                <span>{item.title}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminSlideBar;
