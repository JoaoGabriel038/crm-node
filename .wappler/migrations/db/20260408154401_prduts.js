
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('products', async function (table) {
      table.renameColumn('nome', 'name');
      table.dropColumn('valor');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('products', async function (table) {
      table.renameColumn('name', 'nome');
      table.float('valor');
    })
};
