import { useState, useEffect } from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import ShipmentModal from '../../components/common/ShipmentModal/ShipmentModal';
import { logout } from '../../services/authService';
import { getUser } from '../../utils/authUtils';

const Home = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if user is admin
        const user = getUser();
        if (user && user.user_type === 'admin') {
            setIsAdmin(true);
        }
    }, []);

    const handleShipmentCreation = () => {
        setIsModalOpen(true);
    };

    const handleShipmentTracking = () => {
        navigate('/tracking');
    };

    const handleUserDashboard = () => {
        navigate('/dashboard');
    };

    const handleAdminDashboard = () => {
        navigate('/admin/dashboard');
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Welcome to half-life courrier service
                </h1>

                <div className="flex flex-col gap-4">
                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleShipmentCreation}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        Shipment Creation
                    </Button>

                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleShipmentTracking}
                    >
                        Shipment Tracking
                    </Button>

                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleUserDashboard}
                    >
                        User Dashboard
                    </Button>

                    {isAdmin && (
                        <Button
                            type="primary"
                            size="large"
                            block
                            onClick={handleAdminDashboard}
                        >
                            Admin Dashboard
                        </Button>
                    )}

                    <Button
                        type="default"
                        size="large"
                        block
                        onClick={handleLogout}
                        className="mt-4 border-red-500 text-red-500 hover:bg-red-50"
                        danger
                    >
                        Logout
                    </Button>
                </div>
            </div>

            <ShipmentModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default Home;
