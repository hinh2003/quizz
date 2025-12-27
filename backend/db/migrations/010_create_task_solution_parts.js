export const up = async (knex) => {
  await knex.schema.createTable('task_solution_parts', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('task_id').notNullable().references('id').inTable('tasks').onDelete('CASCADE');
    table.string('part_name', 100).notNullable();
    table.string('type', 50).notNullable();
    table.check('?? IN (\'markdown\', \'code\', \'file\', \'link\')', ['type']);
    table.text('content').nullable();
    table.string('file_path').nullable();
    table.string('url').nullable();
    table.integer('order_index').notNullable();
    table.timestamps(true, true);
    table.index('task_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('task_solution_parts');
};
