
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('type_user', async function (table) {
      table.increments('id');
      table.string('name');
    })
    .withSchema('public')
    .table('users', async function (table) {
      table.integer('status').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.string('status', 255).alter();
    })
    .withSchema('public')
    .dropTable('type_user')
};
