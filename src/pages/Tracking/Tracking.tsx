import React, { useState, useEffect } from 'react';
import { Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../../components/common/Input/CustomInput';
import { getShipmentById, type Shipment, type ShipmentStatus } from '../../services/shipmentService';

const STATUS_STEPS: ShipmentStatus[] = [
    'Shipping Soon',
    'Shipped',
    'Out for Delivery',
    'Delivered'
];

const Tracking = () => {
    const navigate = useNavigate();
    const [trackingId, setTrackingId] = useState('');
    const [shipment, setShipment] = useState<Shipment | null>(null);
    const [loading, setLoading] = useState(false);

    // Debounce search logic
    useEffect(() => {
        const timer = setTimeout(() => {
            if (trackingId.trim()) {
                fetchShipment(trackingId);
            } else {
                setShipment(null);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [trackingId]);

    const fetchShipment = async (trackingNumber: string) => {
        setLoading(true);
        const result = await getShipmentById(trackingNumber);
        setLoading(false);

        if (result.success && result.shipment) {
            setShipment(result.shipment);
        } else {
            setShipment(null);
            if (trackingNumber.trim()) {
                message.error(result.error || 'Shipment not found');
            }
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTrackingId(e.target.value);
    };

    const getStatusIndex = (status: ShipmentStatus) => {
        return STATUS_STEPS.indexOf(status);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-gray-800">Shipment Tracking</h1>
                    <Button onClick={() => navigate('/')}>Back to Home</Button>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <CustomInput
                        label="Track your shipment"
                        placeholder="Enter tracking number..."
                        value={trackingId}
                        onChange={handleInputChange}
                        className="mb-0"
                    />
                    {loading && <p className="text-gray-500 mt-2">Searching...</p>}
                    {!loading && trackingId && !shipment && (
                        <p className="text-gray-500 mt-2">No shipment found.</p>
                    )}
                </div>

                {/* Shipment Details & Status Bar */}
                {shipment && (
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold mb-6 text-gray-800">Shipment Details</h2>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div>
                                <p className="text-sm text-gray-500">Tracking Number</p>
                                <p className="font-medium">{shipment.trackingNumber}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Current Status</p>
                                <p className="font-medium text-blue-600">{shipment.status}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Recipient</p>
                                <p className="font-medium">{shipment.recipientName}</p>
                                <p className="text-sm text-gray-600">{shipment.recipientAddress}</p>
                            </div>
                        </div>

                        <div className="border-t pt-8">
                            <h3 className="text-lg font-semibold mb-6 text-gray-700">Tracking Progress</h3>
                            <div className="relative flex items-center justify-between w-full">
                                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
                                <div
                                    className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-green-500 transition-all duration-500 -z-10"
                                    style={{ width: `${(getStatusIndex(shipment.status) / (STATUS_STEPS.length - 1)) * 100}%` }}
                                ></div>

                                {STATUS_STEPS.map((step, index) => {
                                    const currentIndex = getStatusIndex(shipment.status);
                                    const isCompleted = index <= currentIndex;
                                    const isCurrent = index === currentIndex;

                                    return (
                                        <div key={step} className="flex flex-col items-center">
                                            <div
                                                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${isCompleted
                                                    ? 'bg-green-500 border-green-500 text-white'
                                                    : 'bg-white border-gray-300 text-gray-300'
                                                    }`}
                                            >
                                                {isCompleted ? (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : (
                                                    <span>{index + 1}</span>
                                                )}
                                            </div>
                                            <p className={`text-xs mt-2 font-medium ${isCurrent ? 'text-green-600' :
                                                isCompleted ? 'text-gray-800' : 'text-gray-400'
                                                }`}>
                                                {step}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tracking;
