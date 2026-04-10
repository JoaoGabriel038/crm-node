
exports.up = function (knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('department_tickets')

};
