
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.string('token');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.dropColumn('token');
    })
};
