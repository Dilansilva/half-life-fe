import React, { useState, useEffect } from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import CustomInput from '../../components/common/Input/CustomInput';
import { searchShipments, type Shipment, type ShipmentStatus } from '../../services/shipmentService';

const STATUS_STEPS: ShipmentStatus[] = [
    'Shipping Soon',
    'Shipped',
    'Out for Delivery',
    'Delivered'
];

const Tracking = () => {
    const navigate = useNavigate();
    const [trackingId, setTrackingId] = useState('');
    const [shipments, setShipments] = useState<Shipment[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);

    // Debounce search logic
    useEffect(() => {
        const timer = setTimeout(() => {
            if (trackingId.trim()) {
                fetchShipments(trackingId);
            } else {
                setShipments([]);
                setSelectedShipment(null);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [trackingId]);

    const fetchShipments = async (query: string) => {
        setLoading(true);
        try {
            const results = await searchShipments(query);
            setShipments(results);
            // If user searches and there is exactly one result, maybe auto-select? 
            // The prompt says "when user click on one of there shipment those shipments should display".
            // So I will stick to list first.
            if (results.length === 0) {
                setSelectedShipment(null);
            }
        } catch (error) {
            console.error("Failed to fetch shipments", error);
        } finally {
            setLoading(false);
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
                    {!loading && trackingId && shipments.length === 0 && (
                        <p className="text-gray-500 mt-2">No shipments found.</p>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* List of Shipments */}
                    {shipments.length > 0 && (
                        <div className="bg-white p-4 rounded-lg shadow-md md:col-span-1 h-fit">
                            <h2 className="text-lg font-semibold mb-4 text-gray-700">Found Shipments</h2>
                            <ul className="space-y-2">
                                {shipments.map((shipment) => (
                                    <li
                                        key={shipment.id}
                                        onClick={() => setSelectedShipment(shipment)}
                                        className={`p-3 rounded-md cursor-pointer transition-colors border ${selectedShipment?.id === shipment.id
                                            ? 'bg-blue-50 border-blue-500'
                                            : 'hover:bg-gray-50 border-gray-200'
                                            }`}
                                    >
                                        <p className="font-medium text-gray-800">{shipment.trackingNumber}</p>
                                        <p className="text-sm text-gray-500">To: {shipment.recipientName}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Shipment Details & Status Bar */}
                    {selectedShipment && (
                        <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">Shipment Details</h2>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                <div>
                                    <p className="text-sm text-gray-500">Tracking Number</p>
                                    <p className="font-medium">{selectedShipment.trackingNumber}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Current Status</p>
                                    <p className="font-medium text-blue-600">{selectedShipment.status}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Recipient</p>
                                    <p className="font-medium">{selectedShipment.recipientName}</p>
                                    <p className="text-sm text-gray-600">{selectedShipment.recipientAddress}</p>
                                </div>

                            </div>

                            <div className="border-t pt-8">
                                <h3 className="text-lg font-semibold mb-6 text-gray-700">Tracking Progress</h3>
                                <div className="relative flex items-center justify-between w-full">
                                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10"></div>
                                    <div
                                        className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-green-500 transition-all duration-500 -z-10"
                                        style={{ width: `${(getStatusIndex(selectedShipment.status) / (STATUS_STEPS.length - 1)) * 100}%` }}
                                    ></div>

                                    {STATUS_STEPS.map((step, index) => {
                                        const currentIndex = getStatusIndex(selectedShipment.status);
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
        </div>
    );
};

export default Tracking;
