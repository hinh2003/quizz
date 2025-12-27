export const up = async (knex) => {
  await knex.schema.createTable('tasks', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('collection_id').notNullable().references('id').inTable('collections').onDelete('CASCADE');
    table.string('title', 255).notNullable();
    table.text('description').nullable();
    table.string('difficulty', 50).nullable();
    table.check('?? IN (\'easy\', \'medium\', \'hard\')', ['difficulty']);
    table.integer('order_index').nullable();
    table.boolean('is_published').notNullable().defaultTo(false);
    table.timestamps(true, true);
    table.index('collection_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('tasks');
};
