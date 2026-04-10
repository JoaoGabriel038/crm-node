
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('status_tickets', async function (table) {
      table.string('color');
      table.string('icon');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('status_tickets', async function (table) {
      table.dropColumn('color');
      table.dropColumn('icon');
    })
};
