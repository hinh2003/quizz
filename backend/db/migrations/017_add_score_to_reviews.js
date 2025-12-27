export async function up(knex) {
  return knex.schema.table('reviews', (table) => {
    table.integer('score').unsigned().nullable().comment('Score given by reviewer (0-100)');
  });
}

export async function down(knex) {
  return knex.schema.table('reviews', (table) => {
    table.dropColumn('score');
  });
}
