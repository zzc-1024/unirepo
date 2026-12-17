import { createDatabase } from './connection.js';

export const connection = createDatabase();
export const db = connection.db;
