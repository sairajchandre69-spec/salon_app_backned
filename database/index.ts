import { sequelize } from '../models';
import { env } from '../config/env';

/**
 * Initializes and tests connection to MySQL database, and optionally synchronizes models.
 */
export async function connectDatabase(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log(`[Database]: MySQL Connection established successfully to "${env.DB_NAME}" at ${env.DB_HOST}:${env.DB_PORT}.`);

    if (env.NODE_ENV === 'development') {
      // In development, synchronize models with MySQL. (alter: true safely adjusts tables without dropping)
      await sequelize.sync({ alter: false });
      console.log('[Database]: Sequelize models synchronized successfully.');
    }
  } catch (error) {
    console.error('[Database Error]: Unable to connect to MySQL database:', error);
    throw error;
  }
}

/**
 * Gracefully closes database connection pool.
 */
export async function disconnectDatabase(): Promise<void> {
  try {
    await sequelize.close();
    console.log('[Database]: MySQL connection pool closed.');
  } catch (error) {
    console.error('[Database Error]: Error closing database connection:', error);
  }
}

export { sequelize };
export default connectDatabase;

