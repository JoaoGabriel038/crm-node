
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.dropColumn('status');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.integer('status', 255);
    })
};
