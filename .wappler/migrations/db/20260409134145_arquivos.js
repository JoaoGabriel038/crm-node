
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('files', async function (table) {
      table.increments('id');
      table.string('file_name');
      table.string('file_url');
      table.string('file_type');
      table.datetime('created_at');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('files')
};
