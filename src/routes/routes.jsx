import { Route, Routes } from 'react-router-dom';

import { ROUTES } from '../configs/routes';
import { Home } from '../pages/Home';
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import MainLayout from '../layouts/MainLayout';
import Login from '../pages/Login';
import Promotion from '../pages/Promotion';
import AdminLayout from '../layouts/AdminLayout';
import Dashboard from '../pages/admin/Dashboard';
import Contact from '../pages/Contact';
import Product from '../pages/Product';
import Warranty from '../pages/Warranty';
import SignUp from '../pages/SignUp';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path={ROUTES.about} element={<About />} />
                <Route path={ROUTES.promotion} element={<Promotion />} />
                <Route path={ROUTES.contact} element={<Contact/>} />
                <Route path={ROUTES.product} element={<Product/>} />
                <Route path={ROUTES.warranty} element={<Warranty/>} />
                <Route path={ROUTES.not_found} element={<NotFound />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<SignUp />} />

            </Route>
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
