export const up = async (knex) => {
  await knex.schema.createTable('reviews', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('submission_id').notNullable().references('id').inTable('submissions').onDelete('CASCADE');
    table.uuid('reviewer_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.string('status', 50).notNullable();
    table.check('?? IN (\'in_progress\', \'approved\', \'changes_requested\')', ['status']);
    table.text('summary').nullable();
    table.timestamps(true, true);
    table.index(['submission_id', 'reviewer_id']);
    table.index('status');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('reviews');
};
