import { useState, useEffect } from 'react';
import { Button, Table, Tag } from 'antd';
import { useNavigate } from 'react-router-dom';
import { getUserShipments, type Shipment, type ShipmentStatus } from '../../services/shipmentService';

const UserDashboard = () => {
    const navigate = useNavigate();
    const [shipments, setShipments] = useState<Shipment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchShipments();
    }, []);

    const fetchShipments = async () => {
        try {
            const data = await getUserShipments();
            setShipments(data);
        } catch (error) {
            console.error("Failed to fetch shipments", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: ShipmentStatus) => {
        switch (status) {
            case 'Shipping Soon':
                return 'default';
            case 'Shipped':
                return 'blue';
            case 'Out for Delivery':
                return 'warning';
            case 'Delivered':
                return 'success';
            default:
                return 'default';
        }
    };

    const columns = [
        {
            title: 'Tracking Number',
            dataIndex: 'trackingNumber',
            key: 'trackingNumber',
            render: (text: string) => <span className="font-medium text-gray-700">{text}</span>,
        },
        {
            title: 'Recipient',
            dataIndex: 'recipientName',
            key: 'recipientName',
        },
        {
            title: 'Address',
            dataIndex: 'recipientAddress',
            key: 'recipientAddress',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: ShipmentStatus) => (
                <Tag color={getStatusColor(status)}>
                    {status.toUpperCase()}
                </Tag>
            ),
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">User Dashboard</h1>
                    <Button onClick={() => navigate('/')}>Back to Home</Button>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h2 className="text-xl font-semibold text-gray-700">My Shipments</h2>
                    </div>

                    <Table
                        dataSource={shipments}
                        columns={columns}
                        rowKey="id"
                        loading={loading}
                        pagination={{ pageSize: 5 }}
                        className="bg-white"
                    />
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
