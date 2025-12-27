export const up = async (knex) => {
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('email', 255).notNullable().unique();
    table.string('name', 255).notNullable();
    table.string('password_hash', 255).notNullable();
    table.string('role', 50).notNullable().defaultTo('user');
    table.check('?? IN (\'user\', \'reviewer\', \'admin\')', ['role']);
    table.boolean('is_active').notNullable().defaultTo(true);
    table.timestamps(true, true);
    table.index('email');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('users');
};
