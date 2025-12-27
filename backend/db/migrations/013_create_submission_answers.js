export const up = async (knex) => {
  await knex.schema.createTable('submission_answers', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('submission_id').notNullable().references('id').inTable('submissions').onDelete('CASCADE');
    table.uuid('option_id').notNullable().references('id').inTable('question_options').onDelete('CASCADE');
    table.timestamps(true, true);
    table.unique(['submission_id', 'option_id']);
    table.index('submission_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('submission_answers');
};
