export const up = async (knex) => {
  await knex.schema.createTable('collections', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('org_id').notNullable().references('id').inTable('orgs').onDelete('CASCADE');
    table.string('title', 255).notNullable();
    table.text('description').nullable();
    table.string('slug', 100).notNullable();
    table.boolean('is_published').notNullable().defaultTo(false);
    table.timestamps(true, true);
    table.unique(['org_id', 'slug']);
    table.index('org_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('collections');
};
