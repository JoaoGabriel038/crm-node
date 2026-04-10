
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.datetime('created_at').alter();
      table.datetime('updated_at').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.timestamp('created_at').alter();
      table.timestamp('updated_at').alter();
    })
};
