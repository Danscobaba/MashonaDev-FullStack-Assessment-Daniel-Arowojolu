const bcrypt = require('bcryptjs');
const dashboardTemplate = require('../fixtures/dashboard-template.json');

exports.seed = async function seed(knex) {
  await knex('shipments').del();
  await knex('dashboard_growth_points').del();
  await knex('dashboard_metrics').del();
  await knex('users').del();

  const passwordHash = await bcrypt.hash('Password@123', 12);

  const [user] = await knex('users')
    .insert({
      email: 'daniel@mashona.com',
      first_name: 'Daniel',
      last_name: 'Akinyemi',
      password_hash: passwordHash,
      phone_number: '+2348167190132',
      wallet_balance: 3000000.28,
    })
    .returning(['id']);

  const userId = user.id;

  await knex('dashboard_metrics').insert(
    dashboardTemplate.metrics.map((metric) => ({
      user_id: userId,
      metric_key: metric.key,
      label: metric.label,
      value: metric.value,
      change_percentage: metric.changePercentage,
      comparison_value: metric.comparisonValue,
    })),
  );

  const growthRows = Object.entries(dashboardTemplate.growth).flatMap(([rangeType, points]) =>
    points.map((point, index) => ({
      user_id: userId,
      range_type: rangeType,
      label: point.label,
      value: point.value,
      sort_order: index,
    })),
  );

  await knex('dashboard_growth_points').insert(growthRows);

  await knex('shipments').insert(
    dashboardTemplate.shipments.map((shipment) => ({
      user_id: userId,
      tracking_id: shipment.trackingId,
      sender_name: shipment.sender,
      receiver_name: shipment.receiver,
      pickup_location: shipment.pickup,
      delivery_location: shipment.delivery,
      amount: shipment.amount,
      direction: shipment.direction,
      status: shipment.status,
      payment_status: shipment.paymentStatus,
      processing_time: shipment.processingTime,
      shipment_type: shipment.shipmentType,
      package_count: shipment.packageCount,
      shipment_date: shipment.shipmentDate,
      expected_delivery: shipment.expectedDelivery,
    })),
  );
};
