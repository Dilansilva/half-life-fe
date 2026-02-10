export type ShipmentStatus = 'Shipping Soon' | 'Shipped' | 'Out for Delivery' | 'Delivered';

export interface Shipment {
    id: string;
    trackingNumber: string;
    senderIndex: string; // just for reference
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

export const getUserShipments = async (): Promise<Shipment[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(MOCK_SHIPMENTS);
        }, 500);
    });
};

export const getAllShipments = async (): Promise<Shipment[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([...MOCK_SHIPMENTS]);
        }, 500);
    });
};

export const updateShipmentStatus = async (id: string, status: ShipmentStatus): Promise<void> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const shipment = MOCK_SHIPMENTS.find(s => s.id === id);
            if (shipment) {
                shipment.status = status;
            }
            resolve();
        }, 500);
    });
};
