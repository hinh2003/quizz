export const up = async (knex) => {
  await knex.schema.createTable('task_questions', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('task_id').notNullable().references('id').inTable('tasks').onDelete('CASCADE');
    table.string('type', 50).notNullable();
    table.check('?? IN (\'mcq\', \'free_response\', \'coding\')', ['type']);
    table.text('prompt').notNullable();
    table.jsonb('metadata').nullable();
    table.integer('order_index').notNullable();
    table.timestamps(true, true);
    table.index('task_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('task_questions');
};
