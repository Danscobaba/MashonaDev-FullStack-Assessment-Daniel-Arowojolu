import type { PaymentStatus, ShipmentStatus } from '@/features/dashboard/utils/shipmentStatus';

export type DashboardShipment = {
  amount: string;
  delivery: string;
  expectedDelivery: string;
  packageCount: string;
  paymentStatus: PaymentStatus;
  pickup: string;
  processingTime: string;
  receiver: string;
  sender: string;
  shipmentDate: string;
  shipmentType: string;
  status: ShipmentStatus;
  trackingId: string;
};
