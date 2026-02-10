import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated, getUser } from '../utils/authUtils';

interface AdminRouteProps {
    children: React.ReactNode;
}

const AdminRoute = ({ children }: AdminRouteProps) => {
    const location = useLocation();

    if (!isAuthenticated()) {
        // Redirect to login page if not authenticated
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    const user = getUser();
    if (!user || user.user_type !== 'admin') {
        // Redirect to home page if not admin
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default AdminRoute;
