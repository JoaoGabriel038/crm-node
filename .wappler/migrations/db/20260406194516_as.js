
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('permissions', async function (table) {
      table.integer('permission_level').alter();
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('permissions', async function (table) {
      table.string('permission_level', 255).alter();
    })
};
