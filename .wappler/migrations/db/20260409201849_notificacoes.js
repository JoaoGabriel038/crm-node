
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('notifications', async function (table) {
      table.increments('id');
      table.datetime('createad_at');
      table.string('title');
      table.string('icon');
      table.string('url');
      table.string('status');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('notifications')
};
