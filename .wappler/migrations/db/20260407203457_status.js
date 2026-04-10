
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('status_tickets', async function (table) {
      table.increments('id');
      table.string('name');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('status_tickets')
};
