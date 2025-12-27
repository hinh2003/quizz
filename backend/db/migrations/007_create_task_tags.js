export const up = async (knex) => {
  await knex.schema.createTable('task_tags', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('task_id').notNullable().references('id').inTable('tasks').onDelete('CASCADE');
    table.uuid('tag_id').notNullable().references('id').inTable('tags').onDelete('CASCADE');
    table.timestamps(true, true);
    table.unique(['task_id', 'tag_id']);
    table.index('task_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('task_tags');
};
