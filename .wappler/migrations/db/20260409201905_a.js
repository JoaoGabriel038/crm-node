
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('notifications', async function (table) {
      table.renameColumn('createad_at', 'created_at');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('notifications', async function (table) {
      table.renameColumn('created_at', 'createad_at');
    })
};
