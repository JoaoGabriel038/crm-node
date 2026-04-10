
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('tickets', async function (table) {
      table.increments('id');
      table.datetime('created_at');
      table.datetime('updated_at');
      table.string('tittle');
      table.text('description');
      table.integer('send_email');
      table.integer('status');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('tickets')
};
