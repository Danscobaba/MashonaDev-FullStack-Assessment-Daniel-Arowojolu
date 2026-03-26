import { ChevronUp, Clock3 } from 'lucide-react';
import { useState } from 'react';

import ShipmentDetailsModal from '@/features/dashboard/components/ShipmentDetailsModal';
import type { DashboardShipment } from '@/features/dashboard/types/shipment';
import {
  getPaymentStatusPresentation,
  getShipmentStatusPresentation,
} from '@/features/dashboard/utils/shipmentStatus';
import { Button } from '@/shared/ui/Button';

type ShipmentCardProps = {
  shipment: DashboardShipment;
};

const ShipmentCard = ({ shipment }: ShipmentCardProps) => {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const paymentStatusPresentation = getPaymentStatusPresentation(shipment.paymentStatus);
  const statusPresentation = getShipmentStatusPresentation(shipment.status);

  return (
    <>
      <article className="rounded-[12px] bg-white p-4 shadow-card md:p-5">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="grid flex-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                  Tracking ID
                </p>
                <p className="mt-1 text-[13px] font-semibold text-[#7b89dc]">{shipment.trackingId}</p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                  Sender
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#51545d]">{shipment.sender}</p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                  Receiver
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#51545d]">{shipment.receiver}</p>
              </div>
            </div>

            <button className="self-end text-primary lg:self-start" type="button">
              <ChevronUp className="h-6 w-6" />
            </button>
          </div>

          <div className="grid gap-4 border-t border-[#f1f3f9] pt-4 sm:grid-cols-2 xl:grid-cols-5">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Pick Up From
              </p>
              <div className="mt-2 inline-flex items-center gap-2 text-[12px] font-medium text-[#51545d]">
                <img alt="" className="h-4 w-4" src="/images/twemoji_flag-nigeria.png" />
                {shipment.pickup}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Delivery To
              </p>
              <div className="mt-2 inline-flex items-center gap-2 text-[12px] font-medium text-[#51545d]">
                <img alt="" className="h-4 w-4" src="/images/twemoji_flag-nigeria.png" />
                {shipment.delivery}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Amount
              </p>
              <p className="mt-2 text-[13px] font-medium text-[#51545d]">{shipment.amount}</p>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Status
              </p>
              <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${statusPresentation.badgeClassName}`}>
                {shipment.status}
              </span>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Payment Status
              </p>
              <span className={`mt-2 inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${paymentStatusPresentation.badgeClassName}`}>
                {shipment.paymentStatus}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[#f1f3f9] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.03em] text-[#c1c6d3]">
                Processing Time
              </p>
              <div className="mt-2 inline-flex items-center gap-2 text-[12px] font-medium text-[#51545d]">
                <Clock3 className="h-4 w-4 text-[#51545d]" />
                {shipment.processingTime}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <Button
                className="h-9 rounded-[9px] border border-primary bg-white px-4 text-sm text-primary shadow-none hover:border-surface-400 hover:bg-surface-50 hover:text-ink-500"
                onClick={() => setIsDetailsOpen(true)}
                type="button"
              >
                View More
              </Button>
              <Button className={paymentStatusPresentation.actionClassName} type="button">
                {paymentStatusPresentation.actionLabel}
              </Button>
            </div>
          </div>
        </div>
      </article>

      <ShipmentDetailsModal onClose={() => setIsDetailsOpen(false)} open={isDetailsOpen} shipment={shipment} />
    </>
  );
};

export default ShipmentCard;
