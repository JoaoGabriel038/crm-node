
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.integer('department_id').unsigned();
      table.foreign('department_id').references('id').inTable('public.department_tickets').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.dropForeign('department_id');
      table.dropColumn('department_id');
    })
};
