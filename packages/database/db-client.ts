import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import * as schema from './schema'

const client = new Pool({
  connectionString: process.env.DATABASE_URL as string,
})

const dbClient = drizzle(client, { schema, logger: process.env.ORM_LOGS === 'true' })

export { dbClient }
