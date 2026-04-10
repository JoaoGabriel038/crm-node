
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('notifications', async function (table) {
      table.integer('user_id').unsigned();
      table.foreign('user_id').references('id').inTable('public.users').onUpdate('CASCADE').onDelete('CASCADE');
      table.integer('ticket_id').unsigned();
      table.foreign('ticket_id').references('id').inTable('public.tickets').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('notifications', async function (table) {
      table.dropForeign('user_id');
      table.dropColumn('user_id');
      table.dropForeign('ticket_id');
      table.dropColumn('ticket_id');
    })
};
