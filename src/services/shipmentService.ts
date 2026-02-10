import { apiClient } from '../utils/apiClient';

export interface CreateShipmentRequest {
    recipient_name: string;
    recipient_address: string;
    package_details: string;
}

export interface CreateShipmentResponse {
    message: string;
    shipment?: {
        id: number;
        tracking_number: string;
    };
}

export const createShipment = async (
    recipientName: string,
    recipientAddress: string,
    packageDetails: string
): Promise<{ success: boolean; error?: string; trackingNumber?: string }> => {
    const { data, error } = await apiClient.post<CreateShipmentResponse>(
        '/shipments/create',
        {
            recipient_name: recipientName,
            recipient_address: recipientAddress,
            package_details: packageDetails,
        }
    );

    if (error) {
        return {
            success: false,
            error: error.message,
        };
    }

    if (data && data.shipment) {
        return {
            success: true,
            trackingNumber: data.shipment.tracking_number,
        };
    }

    return {
        success: false,
        error: 'Unexpected error occurred',
    };
};

// Helper function to convert status from API format to display format
const formatStatus = (status: string): ShipmentStatus => {
    const statusMap: { [key: string]: ShipmentStatus } = {
        'shipping soon': 'Shipping Soon',
        'shipped': 'Shipped',
        'out for delivery': 'Out for Delivery',
        'delivered': 'Delivered',
    };
    return statusMap[status.toLowerCase()] || 'Shipping Soon';
};

export const getShipmentById = async (
    trackingNumber: string
): Promise<{ success: boolean; error?: string; shipment?: Shipment }> => {
    const { data, error } = await apiClient.get<{ shipment: any }>(
        `/shipments/${trackingNumber}`
    );

    if (error) {
        return {
            success: false,
            error: error.message,
        };
    }

    if (data && data.shipment) {
        const shipment: Shipment = {
            id: data.shipment.id.toString(),
            trackingNumber: data.shipment.id.toString(), // id is the tracking number
            senderIndex: data.shipment.sender_id?.toString() || '',
            recipientName: data.shipment.recipient_name,
            recipientAddress: data.shipment.recipient_address,
            status: formatStatus(data.shipment.status),
        };

        return {
            success: true,
            shipment,
        };
    }

    return {
        success: false,
        error: 'Shipment not found',
    };
};

export const getUserShipments = async (): Promise<Shipment[]> => {
    const { data, error } = await apiClient.get<{ shipments: any[] }>(
        '/dashboard'
    );

    if (error || !data || !data.shipments) {
        return [];
    }

    return data.shipments.map((item: any) => ({
        id: item.id.toString(),
        trackingNumber: item.id.toString(),
        senderIndex: item.sender_id?.toString() || '',
        recipientName: item.recipient_name,
        recipientAddress: item.recipient_address,
        status: formatStatus(item.status),
    }));
};

export type ShipmentStatus = 'Shipping Soon' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface Shipment {
    id: string;
    trackingNumber: string;
    senderIndex?: string;
    senderName?: string;
    senderAddress?: string;
    recipientName: string;
    recipientAddress: string;
    status: ShipmentStatus;
}

const MOCK_SHIPMENTS: Shipment[] = [
    {
        id: '1',
        trackingNumber: 'TRK123456789',
        senderIndex: 'S001',
        recipientName: 'John Doe',
        recipientAddress: '123 Elm St, Springfield',
        status: 'Shipped'
    },
    {
        id: '2',
        trackingNumber: 'TRK987654321',
        senderIndex: 'S002',
        recipientName: 'Jane Smith',
        recipientAddress: '456 Oak Ave, Metropolis',
        status: 'Delivered'
    },
    {
        id: '3',
        trackingNumber: 'TRK456123789',
        senderIndex: 'S003',
        recipientName: 'Alice Johnson',
        recipientAddress: '789 Pine Ln, Gotham',
        status: 'Shipping Soon'
    },
    {
        id: '4',
        trackingNumber: 'TRK789123456',
        senderIndex: 'S004',
        recipientName: 'Bob Brown',
        recipientAddress: '321 Maple Dr, Star City',
        status: 'Out for Delivery'
    },
];

export const searchShipments = async (query: string): Promise<Shipment[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (!query) {
                resolve([]);
                return;
            }
            const lowerQuery = query.toLowerCase();
            const results = MOCK_SHIPMENTS.filter((shipment) =>
                shipment.trackingNumber.toLowerCase().includes(lowerQuery)
            );
            resolve(results);
        }, 500); // Simulate network delay
    });
};

export const getAllShipments = async (): Promise<Shipment[]> => {
    const { data, error } = await apiClient.get<{ shipments: any[] }>('/dashboard/admin');

    if (error || !data || !data.shipments) {
        return [];
    }

    return data.shipments.map((item: any) => ({
        id: item.id.toString(),
        trackingNumber: item.id.toString(),
        senderName: item.sender_name,
        senderAddress: item.sender_address,
        recipientName: item.recipient_name,
        recipientAddress: item.recipient_address,
        status: formatStatus(item.status),
    }));
};

export const updateShipmentStatus = async (id: string, status: ShipmentStatus): Promise<void> => {
    const statusMap: { [key in ShipmentStatus]: string } = {
        'Shipping Soon': 'shipping soon',
        'Shipped': 'shipped',
        'Out for Delivery': 'out for delivery',
        'Delivered': 'delivered',
    };

    const { error } = await apiClient.patch(`/shipments/${id}/status`, {
        status: statusMap[status],
    });

    if (error) {
        throw new Error(error.message);
    }
};
