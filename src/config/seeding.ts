import { Seeder } from 'sequelize-cli';

export const seedDatabase = async () => {
  const seeder = new Seeder({
    storage: 'sequelize',
    storageOptions: {
      sequelize: require('./database').default,
    },
    context: require('./database').default.getQueryInterface(),
  });

  await seeder.up();
};