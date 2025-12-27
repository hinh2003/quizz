export const up = async (knex) => {
  await knex.schema.createTable('question_options', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('question_id').notNullable().references('id').inTable('task_questions').onDelete('CASCADE');
    table.text('label').notNullable();
    table.boolean('is_correct').notNullable().defaultTo(false);
    table.integer('order_index').notNullable();
    table.timestamps(true, true);
    table.index('question_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('question_options');
};
