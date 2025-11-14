import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div>
            <header>
                <Header />
            </header>

            {/* nội dung thay đổi */}
            <Outlet />

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default MainLayout;
