
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.string('permission_level').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('users', async function (table) {
      table.string('permission_level', 255).alter();
    })
};
