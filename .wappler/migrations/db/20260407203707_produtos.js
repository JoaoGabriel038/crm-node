
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('produtos', async function (table) {
      table.string('nome');
      table.float('valor');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('produtos', async function (table) {
      table.dropColumn('nome');
      table.dropColumn('valor');
    })
};
