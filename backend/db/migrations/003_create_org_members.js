export const up = async (knex) => {
  await knex.schema.createTable('org_members', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('org_id').notNullable().references('id').inTable('orgs').onDelete('CASCADE');
    table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.string('role', 50).notNullable().defaultTo('member');
    table.check('?? IN (\'member\', \'reviewer\', \'admin\')', ['role']);
    table.timestamps(true, true);
    table.unique(['org_id', 'user_id']);
    table.index(['org_id', 'user_id']);
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('org_members');
};
