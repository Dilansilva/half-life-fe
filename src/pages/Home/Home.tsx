import { Button } from 'antd';

const Home = () => {
    const handleShipmentCreation = () => {
        console.log('Navigate to Shipment Creation');
    };

    const handleShipmentTracking = () => {
        console.log('Navigate to Shipment Tracking');
    };

    const handleUserDashboard = () => {
        console.log('Navigate to User Dashboard');
    };

    const handleAdminDashboard = () => {
        console.log('Navigate to Admin Dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
                    Welcome
                </h1>

                <div className="flex flex-col gap-4">
                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleShipmentCreation}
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

                    <Button
                        type="primary"
                        size="large"
                        block
                        onClick={handleAdminDashboard}
                    >
                        Admin Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Home;
