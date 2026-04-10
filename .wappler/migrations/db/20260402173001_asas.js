
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('permissions', async function (table) {
      table.renameColumn('level', 'permission_level');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('permissions', async function (table) {
      table.renameColumn('permission_level', 'level');
    })
};
