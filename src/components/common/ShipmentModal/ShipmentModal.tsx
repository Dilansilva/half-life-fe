
import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Button, message } from 'antd';
import CustomInput from '../Input/CustomInput';
import { createShipment } from '../../../services/shipmentService';
import { getUser } from '../../../utils/authUtils';

interface ShipmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ShipmentModal = ({ isOpen, onClose }: ShipmentModalProps) => {
    const [recipientName, setRecipientName] = useState('');
    const [recipientAddress, setRecipientAddress] = useState('');
    const [shipmentDetails, setShipmentDetails] = useState('');
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [loading, setLoading] = useState(false);
    const [senderName, setSenderName] = useState('');
    const [senderAddress, setSenderAddress] = useState('');

    useEffect(() => {
        // Get sender details from stored user data
        const user = getUser();
        if (user) {
            setSenderName(user.name);
            setSenderAddress(user.address);
        }
    }, []);

    if (!isOpen) return null;

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!recipientName.trim()) newErrors.recipientName = 'Recipient Name is required';
        if (!recipientAddress.trim()) newErrors.recipientAddress = 'Recipient Address is required';
        if (!shipmentDetails.trim()) newErrors.shipmentDetails = 'Shipment Details are required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (validate()) {
            setLoading(true);

            const result = await createShipment(
                recipientName,
                recipientAddress,
                shipmentDetails
            );

            setLoading(false);

            if (result.success) {
                message.success(`Shipment created successfully! Tracking number: ${result.trackingNumber}`);
                onClose();
                // Reset form
                setRecipientName('');
                setRecipientAddress('');
                setShipmentDetails('');
                setErrors({});
            } else {
                message.error(result.error || 'Failed to create shipment');
            }
        }
    };

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 m-4 relative animate-fade-in-up">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Create New Shipment</h2>

                <div className="space-y-4">
                    {/* Read-only Sender Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <CustomInput
                            label="Sender Name"
                            value={senderName}
                            disabled
                            className="bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                        <CustomInput
                            label="Sender Address"
                            value={senderAddress}
                            disabled
                            className="bg-gray-100 text-gray-500 cursor-not-allowed"
                        />
                    </div>

                    <div className="border-t border-gray-200 my-4"></div>

                    {/* Editable Recipient Details */}
                    <CustomInput
                        label="Recipient Name"
                        value={recipientName}
                        onChange={(e) => setRecipientName(e.target.value)}
                        error={errors.recipientName}
                        placeholder="Enter recipient name"
                    />

                    <CustomInput
                        label="Recipient Address"
                        value={recipientAddress}
                        onChange={(e) => setRecipientAddress(e.target.value)}
                        error={errors.recipientAddress}
                        placeholder="Enter recipient address"
                    />

                    <CustomInput
                        type="textarea"
                        label="Shipment Details"
                        value={shipmentDetails}
                        onChange={(e) => setShipmentDetails(e.target.value)}
                        error={errors.shipmentDetails}
                        placeholder="Enter shipment details"
                        rows={4}
                    />
                </div>

                <div className="flex justify-end gap-3 mt-8">
                    <Button onClick={onClose} size="large" disabled={loading}>
                        Cancel
                    </Button>
                    <Button
                        type="primary"
                        onClick={handleSubmit}
                        size="large"
                        loading={loading}
                        disabled={loading}
                    >
                        Create Shipment
                    </Button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ShipmentModal;
