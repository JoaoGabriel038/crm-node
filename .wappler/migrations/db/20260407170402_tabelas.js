
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('department', async function (table) {
      table.increments('id');
      table.string('name');
    })
    .withSchema('public')
    .createTable('produtos', async function (table) {
      table.increments('id');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('produtos')
    .withSchema('public')
    .dropTable('department')
};
