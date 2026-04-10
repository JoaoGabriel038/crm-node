
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.integer('product_id').unsigned();
      table.foreign('product_id').references('id').inTable('public.produtos').onUpdate('CASCADE').onDelete('CASCADE');
      table.integer('responsible_id').unsigned();
      table.foreign('responsible_id').references('id').inTable('public.users').onUpdate('CASCADE').onDelete('CASCADE');
      table.integer('client_id').unsigned();
      table.foreign('client_id').references('id').inTable('public.users').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.dropForeign('product_id');
      table.dropColumn('product_id');
      table.dropForeign('responsible_id');
      table.dropColumn('responsible_id');
      table.dropForeign('client_id');
      table.dropColumn('client_id');
    })
};
