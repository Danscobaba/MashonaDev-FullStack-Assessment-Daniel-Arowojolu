import type { Knex } from 'knex';

import dashboardTemplate from '../../db/fixtures/dashboard-template.json';
import { db } from '../../db/knex';

type UserRecord = {
  wallet_balance: number | string;
};

type MetricRecord = {
  change_percentage: number;
  comparison_value: number;
  label: string;
  metric_key: string;
  value: number;
};

type GrowthRecord = {
  label: string;
  range_type: 'month' | 'week' | 'year';
  sort_order: number;
  value: number | null;
};

type ShipmentRecord = {
  amount: number | string;
  delivery_location: string;
  expected_delivery: string;
  package_count: string;
  payment_status: string;
  pickup_location: string;
  processing_time: string;
  receiver_name: string;
  sender_name: string;
  shipment_date: string;
  shipment_type: string;
  status: string;
  tracking_id: string;
};

const formatCurrency = (amount: number | string) => {
  const numericAmount = Number(amount);

  return new Intl.NumberFormat('en-NG', {
    currency: 'NGN',
    minimumFractionDigits: numericAmount % 1 === 0 ? 0 : 2,
    style: 'currency',
  })
    .format(numericAmount)
    .replace('NGN', 'N')
    .trim();
};

const buildMetricRows = (userId: string) => {
  return dashboardTemplate.metrics.map((metric) => ({
    change_percentage: metric.changePercentage,
    comparison_value: metric.comparisonValue,
    label: metric.label,
    metric_key: metric.key,
    user_id: userId,
    value: metric.value,
  }));
};

const buildGrowthRows = (userId: string) => {
  return Object.entries(dashboardTemplate.growth).flatMap(([rangeType, points]) =>
    points.map((point, index) => ({
      label: point.label,
      range_type: rangeType,
      sort_order: index,
      user_id: userId,
      value: point.value,
    })),
  );
};

const buildShipmentRows = (userId: string) => {
  return dashboardTemplate.shipments.map((shipment) => ({
    amount: shipment.amount,
    delivery_location: shipment.delivery,
    direction: shipment.direction,
    expected_delivery: shipment.expectedDelivery,
    package_count: shipment.packageCount,
    payment_status: shipment.paymentStatus,
    pickup_location: shipment.pickup,
    processing_time: shipment.processingTime,
    receiver_name: shipment.receiver,
    sender_name: shipment.sender,
    shipment_date: shipment.shipmentDate,
    shipment_type: shipment.shipmentType,
    status: shipment.status,
    tracking_id: shipment.trackingId,
    user_id: userId,
  }));
};

export const bootstrapDashboardForUser = async (trx: Knex.Transaction, userId: string) => {
  await trx('dashboard_metrics').insert(buildMetricRows(userId));
  await trx('dashboard_growth_points').insert(buildGrowthRows(userId));
  await trx('shipments').insert(buildShipmentRows(userId));
};

export const getDashboardPayload = async (userId: string) => {
  const [user, metrics, growthPoints, shipments] = await Promise.all([
    db<UserRecord>('users').select('wallet_balance').where({ id: userId }).first(),
    db<MetricRecord>('dashboard_metrics')
      .select('metric_key', 'label', 'value', 'change_percentage', 'comparison_value')
      .where({ user_id: userId })
      .orderBy('created_at', 'asc'),
    db<GrowthRecord>('dashboard_growth_points')
      .select('range_type', 'label', 'value', 'sort_order')
      .where({ user_id: userId })
      .orderBy([{ column: 'range_type', order: 'asc' }, { column: 'sort_order', order: 'asc' }]),
    db<ShipmentRecord>('shipments')
      .select(
        'tracking_id',
        'sender_name',
        'receiver_name',
        'pickup_location',
        'delivery_location',
        'amount',
        'status',
        'payment_status',
        'processing_time',
        'shipment_date',
        'expected_delivery',
        'shipment_type',
        'package_count',
      )
      .where({ user_id: userId })
      .orderBy('created_at', 'desc'),
  ]);

  const groupedGrowth = {
    month: [] as Array<{ label: string; value: number | null }>,
    week: [] as Array<{ label: string; value: number | null }>,
    year: [] as Array<{ label: string; value: number | null }>,
  };

  growthPoints.forEach((point) => {
    groupedGrowth[point.range_type].push({
      label: point.label,
      value: point.value,
    });
  });

  return {
    growth: groupedGrowth,
    overview: {
      stats: metrics.map((metric) => ({
        changePercentage: metric.change_percentage,
        comparisonValue: metric.comparison_value,
        key: metric.metric_key,
        label: metric.label,
        value: metric.value,
      })),
      walletBalance: Number(user?.wallet_balance ?? 0),
      walletBalanceDisplay: formatCurrency(user?.wallet_balance ?? 0),
    },
    shipments: shipments.map((shipment) => ({
      amount: formatCurrency(shipment.amount),
      delivery: shipment.delivery_location,
      expectedDelivery: shipment.expected_delivery,
      packageCount: shipment.package_count,
      paymentStatus: shipment.payment_status,
      pickup: shipment.pickup_location,
      processingTime: shipment.processing_time,
      receiver: shipment.receiver_name,
      sender: shipment.sender_name,
      shipmentDate: shipment.shipment_date,
      shipmentType: shipment.shipment_type,
      status: shipment.status,
      trackingId: shipment.tracking_id,
    })),
  };
};
