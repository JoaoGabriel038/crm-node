
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('department_ticke', async function (table) {
      table.increments('id');
      table.string('name');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('department_ticke')
};
