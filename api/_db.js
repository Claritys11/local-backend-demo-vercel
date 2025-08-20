import { Pool } from 'pg';

const g=globalThis;let pool=g.__pgPool;
if(!pool){pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.PGSSLMODE==='require'?{rejectUnauthorized:false}:false,max:5});g.__pgPool=pool;}
export default pool;
