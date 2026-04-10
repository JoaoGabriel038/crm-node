
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.datetime('created_at');
      table.datetime('uptaded_at');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.dropColumn('created_at');
      table.dropColumn('uptaded_at');
    })
};
