
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .renameTable('produtos', 'products')
  
};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .renameTable('products', 'produtos')
};
