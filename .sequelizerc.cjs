// .sequelizerc - ES6 Modules
// import path from 'path';
// import { fileURLToPath } from 'url';
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// export default {
//     config: path.resolve('src', 'config', 'database.js'),
//     'models-path': path.resolve('src', 'models'),
//     'migrations-path': path.resolve('migrations'),
//     'seeders-path': path.resolve('seeders')
// };

const path = require('path');

module.exports = {
  config: path.resolve('src', 'config', 'database.js'),
  'models-path': path.resolve('src', 'models'),
  'migrations-path': path.resolve('migrations'),
  'seeders-path': path.resolve('seeders')
};