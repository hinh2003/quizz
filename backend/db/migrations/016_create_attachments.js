export const up = async (knex) => {
  await knex.schema.createTable('attachments', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('type', 50).notNullable();
    table.check('?? IN (\'submission\', \'review\', \'solution\')', ['type']);
    table.uuid('type_id').notNullable();
    table.string('file_name', 255).notNullable();
    table.string('file_path', 500).notNullable();
    table.string('mime_type', 100).notNullable();
    table.integer('file_size').notNullable();
    table.uuid('uploaded_by').notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.timestamps(true, true);
    table.index(['type', 'type_id']);
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('attachments');
};
