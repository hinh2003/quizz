export const up = async (knex) => {
  await knex.schema.createTable('submissions', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('task_id').notNullable().references('id').inTable('tasks').onDelete('CASCADE');
    table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.string('status', 50).notNullable().defaultTo('draft');
    table.check('?? IN (\'draft\', \'pending_review\', \'changes_requested\', \'approved\')', ['status']);
    table.integer('version').notNullable().defaultTo(1);
    table.timestamps(true, true);
    table.index(['task_id', 'user_id']);
    table.index('status');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('submissions');
};
