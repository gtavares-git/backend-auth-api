const fs = require('fs');
const path = require('path');

const usersFilePath = path.join(__dirname, '../data/users.json');

function readUsers() {
  const data = fs.readFileSync(usersFilePath, 'utf-8');
  return JSON.parse(data);
}

function saveUsers(users) {
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
}

function createUser({ name, email, password }) {
  const users = readUsers();

  const userAlreadyExists = users.find(user => user.email === email);
  if (userAlreadyExists) {
    throw new Error('E-mail already registered');
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password, // depois vamos criptografar
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  return {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email
  };
}

module.exports = {
  createUser
};
