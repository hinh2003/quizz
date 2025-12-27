export const up = async (knex) => {
  await knex.schema.createTable('submission_parts', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('submission_id').notNullable().references('id').inTable('submissions').onDelete('CASCADE');
    table.uuid('question_id').notNullable().references('id').inTable('task_questions').onDelete('CASCADE');
    table.string('type', 50).notNullable();
    table.check('?? IN (\'idea\', \'code\', \'explanation\')', ['type']);
    table.text('content').nullable();
    table.jsonb('metadata').nullable();
    table.timestamps(true, true);
    table.index('submission_id');
    table.index('question_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('submission_parts');
};
