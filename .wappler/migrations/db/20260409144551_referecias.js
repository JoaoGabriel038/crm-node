
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('followups', async function (table) {
      table.integer('author_id').unsigned();
      table.foreign('author_id').references('id').inTable('public.users').onUpdate('CASCADE').onDelete('CASCADE');
      table.integer('ticket_id').unsigned();
      table.foreign('ticket_id').references('id').inTable('public.tickets').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('followups', async function (table) {
      table.dropForeign('author_id');
      table.dropColumn('author_id');
      table.dropForeign('ticket_id');
      table.dropColumn('ticket_id');
    })
};
