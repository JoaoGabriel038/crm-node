
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.integer('type_user_id').unsigned();
      table.foreign('type_user_id').references('id').inTable('public.type_user').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.dropForeign('type_user_id');
      table.dropColumn('type_user_id');
    })
};
