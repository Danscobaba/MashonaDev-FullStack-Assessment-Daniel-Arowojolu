export type ShipmentStatus = 'Delayed' | 'Delivered' | 'In-Transit' | 'Pending';
export type PaymentStatus = 'Paid' | 'Pending';

type ShipmentStatusPresentation = {
  badgeClassName: string;
};

type PaymentStatusPresentation = {
  actionClassName: string;
  actionLabel: 'Paid' | 'Pay Now';
  badgeClassName: string;
};

const secondaryActionClassName =
  'h-9 rounded-[9px] border border-surface-300 bg-white px-4 text-[12px] text-ink-400 shadow-none hover:border-surface-400 hover:bg-surface-50 hover:text-ink-500';

const primaryActionClassName =
  'h-9 rounded-[9px] bg-primary px-4 text-[12px] text-white shadow-brand hover:brightness-[1.03]';

const shipmentStatusPresentation: Record<ShipmentStatus, ShipmentStatusPresentation> = {
  Delayed: {
    badgeClassName: 'bg-info-50 text-info-500',
  },
  Delivered: {
    badgeClassName: 'bg-success-50 text-success-500',
  },
  'In-Transit': {
    badgeClassName: 'bg-warning-50 text-warning-500',
  },
  Pending: {
    badgeClassName: 'bg-warning-50 text-warning-500',
  },
};

const paymentStatusPresentation: Record<PaymentStatus, PaymentStatusPresentation> = {
  Paid: {
    actionClassName: secondaryActionClassName,
    actionLabel: 'Paid',
    badgeClassName: 'bg-success-50 text-success-500',
  },
  Pending: {
    actionClassName: primaryActionClassName,
    actionLabel: 'Pay Now',
    badgeClassName: 'bg-warning-50 text-warning-500',
  },
};

export const getShipmentStatusPresentation = (status: ShipmentStatus) => {
  return shipmentStatusPresentation[status];
};

export const getPaymentStatusPresentation = (status: PaymentStatus) => {
  return paymentStatusPresentation[status];
};
