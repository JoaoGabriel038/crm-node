
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('permissions', async function (table) {
      table.increments('id');
      table.string('name');
      table.string('level');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('permissions')
};
