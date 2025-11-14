import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './SignUp.module.scss';
import registerApi from '../../apis/registerApi';

const SignUp = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
        address: '',
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            window.alert('Mật khẩu xác nhận không khớp');
            return;
        }

        try {
            const response = await registerApi.register(formData);
            console.log('Response:', response);
            if (response?.data?.status) {
                window.alert('Đăng ký thành công! Hãy đăng nhập.');
                navigate('/login');
            } else {
                window.alert('Đăng ký thất bại. Kiểm tra lại thông tin.');
            }
        } catch (error) {
            console.error('Register error:', error);
            window.alert('Lỗi kết nối đến máy chủ.');
        }
    };

    return (
        <div className={styles['wrapper']}>
            <div className={styles['content-wrapper']}>
                <h1>TẠO TÀI KHOẢN MỚI</h1>

                <form onSubmit={handleRegister} className={styles['form']}>
                    <div className={styles['form-group']}>
                        <label>Họ và tên</label>
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
                    </div>

                    <div className={styles['form-group']}>
                        <label>Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className={styles['form-group']}>
                        <label>Mật khẩu</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label>Xác nhận mật khẩu</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={styles['form-group']}>
                        <label>Số điện thoại</label>
                        <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
                    </div>

                    <div className={styles['form-group']}>
                        <label>Địa chỉ</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} required />
                    </div>

                    <button type="submit" className={styles['btn-register']}>
                        ĐĂNG KÝ
                    </button>
                </form>

                <p className={styles['text-login']}>
                    Đã có tài khoản?{' '}
                    <Link className={styles['link-login']} to="/login">
                        Đăng nhập tại đây
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
