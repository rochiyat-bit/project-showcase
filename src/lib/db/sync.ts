import sequelize, { testConnection } from './sequelize';
import './models'; // Import models to ensure associations are set up

async function syncDatabase() {
  try {
    // Test connection first
    const connected = await testConnection();

    if (!connected) {
      console.error('Failed to connect to database');
      process.exit(1);
    }

    // Sync all models
    console.log('Syncing database...');

    await sequelize.sync({ alter: true });

    console.log('✓ Database synchronized successfully');
  } catch (error) {
    console.error('✗ Error syncing database:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  syncDatabase().then(() => {
    console.log('Database sync complete');
    process.exit(0);
  });
}

export default syncDatabase;
