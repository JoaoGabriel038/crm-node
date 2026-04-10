
exports.up = function(knex) {
  return knex.schema
    .withSchema('public')
    .createTable('users', async function (table) {
      table.increments('id');
      table.string('fullname');
      table.string('email');
      table.string('password');
      table.string('cellphone');
      table.string('cpf');
      table.string('cnpj');
      table.string('zipcode');
      table.string('address');
      table.string('neightborhood');
      table.string('city');
      table.string('uf');
      table.string('company');
      table.string('phone');
      table.string('avatar');
      table.string('token');
      table.string('permission_level');
      table.string('status');
    })

};

exports.down = function(knex) {
  return knex.schema
    .withSchema('public')
    .dropTable('users')
};
