export const up = async (knex) => {
  await knex.schema.createTable('tags', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('org_id').notNullable().references('id').inTable('orgs').onDelete('CASCADE');
    table.string('name', 100).notNullable();
    table.string('slug', 100).notNullable();
    table.string('color', 10).nullable();
    table.timestamps(true, true);
    table.unique(['org_id', 'slug']);
    table.index('org_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('tags');
};
