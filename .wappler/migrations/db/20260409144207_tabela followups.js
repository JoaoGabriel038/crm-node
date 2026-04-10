
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('followups', async function (table) {
      table.increments('id');
      table.datetime('created_at');
      table.text('description');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('followups')
};
