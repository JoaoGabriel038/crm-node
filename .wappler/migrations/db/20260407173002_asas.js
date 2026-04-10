
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .renameTable('department_ticke', 'department_tickets')
  
};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .renameTable('department_tickets', 'department_ticke')
};
