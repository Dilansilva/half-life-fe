import React, { useEffect, useState } from 'react';
import { getAllShipments, updateShipmentStatus } from '../../services/shipmentService';
import type { Shipment, ShipmentStatus } from '../../services/shipmentService';
import CustomDropdown from '../../components/common/Dropdown/CustomDropdown';
import { message, Table, Tag, Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
    const navigate = useNavigate();

    const [shipments, setShipments] = useState<Shipment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const fetchShipments = async () => {
        setLoading(true);
        try {
            const data = await getAllShipments();
            setShipments(data);
        } catch (error) {
            message.error('Failed to fetch shipments');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShipments();
    }, []);

    const handleStatusChange = async (id: string, newStatus: ShipmentStatus) => {
        try {
            await updateShipmentStatus(id, newStatus);
            message.success('Shipment status updated');
            fetchShipments(); // Refresh list
        } catch (error) {
            message.error('Failed to update status');
        }
    };

    const statusOptions = [
        { label: 'Shipping Soon', value: 'Shipping Soon' },
        { label: 'Shipped', value: 'Shipped' },
        { label: 'Out for Delivery', value: 'Out for Delivery' },
        { label: 'Delivered', value: 'Delivered' },
    ];

    const columns: ColumnsType<Shipment> = [
        {
            title: 'Tracking ID',
            dataIndex: 'trackingNumber',
            key: 'trackingNumber',
            render: (text) => <span className="font-medium text-gray-700">{text}</span>,
        },
        {
            title: 'Sender',
            dataIndex: 'senderIndex',
            key: 'senderIndex',
            render: (text) => <span className="text-gray-500">{text}</span>,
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
            ellipsis: true,
        },
        {
            title: 'Current Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: ShipmentStatus) => {
                let color = 'geekblue';
                if (status === 'Delivered') color = 'green';
                if (status === 'Shipping Soon') color = 'orange';
                if (status === 'Out for Delivery') color = 'cyan';
                return (
                    <Tag color={color} key={status}>
                        {status.toUpperCase()}
                    </Tag>
                );
            },
        },
        {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
                <div className="w-48">
                    <CustomDropdown
                        items={statusOptions}
                        defaultValue={record.status}
                        onChange={(value) => handleStatusChange(record.id, value as ShipmentStatus)}
                        className="w-full"
                    />
                </div>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <div className="text-sm text-gray-500">

                        <Button onClick={() => navigate('/')}>Back to Home</Button>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm overflow-hidden p-6 border border-gray-100">
                    <Table
                        columns={columns}
                        dataSource={shipments}
                        rowKey="id"
                        loading={loading}
                        pagination={{ pageSize: 10 }}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
