
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.dropForeign('product_id');
      table.foreign('product_id').references('id').inTable('public.products').onUpdate('CASCADE').onDelete('CASCADE');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .table('tickets', async function (table) {
      table.dropForeign('product_id');
    })
};
