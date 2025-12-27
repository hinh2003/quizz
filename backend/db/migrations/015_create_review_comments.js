export const up = async (knex) => {
  await knex.schema.createTable('review_comments', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('review_id').notNullable().references('id').inTable('reviews').onDelete('CASCADE');
    table.uuid('submission_part_id').nullable().references('id').inTable('submission_parts').onDelete('SET NULL');
    table.string('target_type', 50).notNullable();
    table.check('?? IN (\'idea\', \'code\', \'general\')', ['target_type']);
    table.text('content').notNullable();
    table.string('severity', 50).nullable();
    table.check('?? IN (\'info\', \'warning\', \'critical\')', ['severity']);
    table.jsonb('metadata').nullable();
    table.timestamps(true, true);
    table.index('review_id');
    table.index('submission_part_id');
  });
};

export const down = async (knex) => {
  await knex.schema.dropTableIfExists('review_comments');
};
