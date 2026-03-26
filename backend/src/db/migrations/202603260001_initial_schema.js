exports.up = async function up(knex) {
  await knex.raw('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');

  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('first_name', 120).notNullable();
    table.string('last_name', 120).notNullable();
    table.string('email', 255).notNullable().unique();
    table.string('phone_number', 40).notNullable();
    table.string('password_hash', 255).notNullable();
    table.decimal('wallet_balance', 14, 2).notNullable().defaultTo(0);
    table.timestamps(true, true);
  });

  await knex.schema.createTable('dashboard_metrics', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table
      .uuid('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');
    table.string('metric_key', 80).notNullable();
    table.string('label', 120).notNullable();
    table.integer('value').notNullable();
    table.integer('change_percentage').notNullable().defaultTo(0);
    table.integer('comparison_value').notNullable().defaultTo(0);
    table.timestamps(true, true);
    table.unique(['user_id', 'metric_key']);
  });

  await knex.schema.createTable('dashboard_growth_points', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table
      .uuid('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');
    table.string('range_type', 40).notNullable();
    table.string('label', 40).notNullable();
    table.integer('value').nullable();
    table.integer('sort_order').notNullable();
    table.timestamps(true, true);
    table.unique(['user_id', 'range_type', 'sort_order']);
  });

  await knex.schema.createTable('shipments', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table
      .uuid('user_id')
      .notNullable()
      .references('id')
      .inTable('users')
      .onDelete('CASCADE');
    table.string('tracking_id', 80).notNullable();
    table.string('sender_name', 140).notNullable();
    table.string('receiver_name', 140).notNullable();
    table.string('pickup_location', 255).notNullable();
    table.string('delivery_location', 255).notNullable();
    table.decimal('amount', 14, 2).notNullable();
    table.string('direction', 40).notNullable();
    table.string('status', 40).notNullable();
    table.string('payment_status', 40).notNullable();
    table.string('processing_time', 80).notNullable();
    table.string('shipment_type', 120).notNullable();
    table.string('package_count', 80).notNullable();
    table.string('shipment_date', 80).notNullable();
    table.string('expected_delivery', 80).notNullable();
    table.timestamps(true, true);
    table.unique(['user_id', 'tracking_id']);
  });
};

exports.down = async function down(knex) {
  await knex.schema.dropTableIfExists('shipments');
  await knex.schema.dropTableIfExists('dashboard_growth_points');
  await knex.schema.dropTableIfExists('dashboard_metrics');
  await knex.schema.dropTableIfExists('users');
};
