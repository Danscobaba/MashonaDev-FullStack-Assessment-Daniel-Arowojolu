import { Clock3, PackageCheck, Truck } from 'lucide-react';

import type { DashboardShipment } from '@/features/dashboard/types/shipment';
import {
  getPaymentStatusPresentation,
  getShipmentStatusPresentation,
} from '@/features/dashboard/utils/shipmentStatus';
import { Button } from '@/shared/ui/Button';
import { Modal } from '@/shared/ui/Modal';

type ShipmentDetailsModalProps = {
  onClose: () => void;
  open: boolean;
  shipment: DashboardShipment;
};

const detailCardClassName = 'rounded-[14px] border border-surface-200 bg-surface-50 p-4';
const detailLabelClassName = 'text-[10px] font-medium uppercase tracking-[0.06em] text-ink-100';
const detailValueClassName = 'mt-2 text-[14px] font-semibold text-ink-600';

const ShipmentDetailsModal = ({
  onClose,
  open,
  shipment,
}: ShipmentDetailsModalProps) => {
  const shipmentStatus = getShipmentStatusPresentation(shipment.status);
  const paymentStatus = getPaymentStatusPresentation(shipment.paymentStatus);

  return (
    <Modal onClose={onClose} open={open} title="Shipment Details">
      <div className="space-y-5">
        <div className="rounded-[16px] bg-primary p-5 text-white sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/70">
                Tracking ID
              </p>
              <p className="mt-2 text-[24px] font-semibold tracking-[-0.04em]">
                {shipment.trackingId}
              </p>
              <p className="mt-2 max-w-[32rem] text-sm leading-6 text-white/78">
                Monitor the current shipment progress, payment state, and delivery details for this order.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${shipmentStatus.badgeClassName}`}>
                {shipment.status}
              </span>
              <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${paymentStatus.badgeClassName}`}>
                {shipment.paymentStatus}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className={detailCardClassName}>
            <div className="flex items-center gap-2 text-primary">
              <Truck className="h-4 w-4" />
              <h3 className="text-[14px] font-semibold text-ink-700">Route Information</h3>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className={detailLabelClassName}>Pick Up From</p>
                <p className={detailValueClassName}>{shipment.pickup}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Delivery To</p>
                <p className={detailValueClassName}>{shipment.delivery}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Shipment Date</p>
                <p className={detailValueClassName}>{shipment.shipmentDate}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Expected Delivery</p>
                <p className={detailValueClassName}>{shipment.expectedDelivery}</p>
              </div>
            </div>
          </section>

          <section className={detailCardClassName}>
            <div className="flex items-center gap-2 text-primary">
              <PackageCheck className="h-4 w-4" />
              <h3 className="text-[14px] font-semibold text-ink-700">Package Information</h3>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className={detailLabelClassName}>Shipment Type</p>
                <p className={detailValueClassName}>{shipment.shipmentType}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Package Count</p>
                <p className={detailValueClassName}>{shipment.packageCount}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Amount</p>
                <p className={detailValueClassName}>{shipment.amount}</p>
              </div>
              <div>
                <p className={detailLabelClassName}>Processing Time</p>
                <div className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-ink-600">
                  <Clock3 className="h-4 w-4 text-ink-400" />
                  {shipment.processingTime}
                </div>
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-[16px] border border-surface-200 bg-white p-4 sm:p-5">
          <h3 className="text-[14px] font-semibold text-ink-700">Shipment Contacts</h3>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className={detailCardClassName}>
              <p className={detailLabelClassName}>Sender</p>
              <p className={detailValueClassName}>{shipment.sender}</p>
            </div>
            <div className={detailCardClassName}>
              <p className={detailLabelClassName}>Receiver</p>
              <p className={detailValueClassName}>{shipment.receiver}</p>
            </div>
          </div>
        </section>

        <div className="flex flex-col gap-3 border-t border-surface-200 pt-5 sm:flex-row sm:items-center sm:justify-end">
          <Button
            className="h-10 rounded-[10px] border border-surface-300 bg-white px-4 text-[13px] text-ink-400 shadow-none hover:border-surface-400 hover:bg-surface-50 hover:text-ink-500"
            onClick={onClose}
            type="button"
          >
            Close
          </Button>

          <Button className={paymentStatus.actionClassName} type="button">
            {paymentStatus.actionLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ShipmentDetailsModal;
