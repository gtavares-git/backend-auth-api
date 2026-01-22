const users = [];

function findByEmail(email) {
  return users.find(user => user.email === email);
}

function save(user) {
  users.push(user);
  return user;
}

function findAll() {
  return users;
}

module.exports = {
  findByEmail,
  save,
  findAll,
};
