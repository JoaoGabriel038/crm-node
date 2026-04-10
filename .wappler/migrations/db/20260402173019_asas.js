
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.dropForeign('permission_level');
      table.foreign('permission_level').references('id').inTable('public.permissions').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.dropForeign('permission_level');
    })
};
