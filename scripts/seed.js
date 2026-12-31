import pg from 'pg';
import bcrypt from 'bcryptjs';
const {Pool}=pg;
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:process.env.NODE_ENV==='production'?{rejectUnauthorized:false}:undefined});
const accounts=[['owner','OWNER_EMAIL','OWNER_PASSWORD','Owner'],['admin','ADMIN_EMAIL','ADMIN_PASSWORD','Admin'],['gudang','GUDANG_EMAIL','GUDANG_PASSWORD','Gudang'],['purchasing','PURCHASING_EMAIL','PURCHASING_PASSWORD','Purchasing']];
try {
 const prepared=accounts.map(([role,ek,pk,label])=>({role,label,email:process.env[ek]?.trim().toLowerCase(),password:process.env[pk]}));
 for(const a of prepared){if(!a.email||!a.password||a.password.length<12)throw new Error(`Set ${a.role} email and a unique password of at least 12 characters.`);}
 if(new Set(prepared.map(a=>a.password)).size!==4)throw new Error('All four starter passwords must be different.');
 for(const a of prepared){const hash=await bcrypt.hash(a.password,12);await pool.query('INSERT INTO users(nama_lengkap,email,password_hash,role) VALUES($1,$2,$3,$4) ON CONFLICT(email) DO NOTHING',[a.label,a.email,hash,a.role]);}
 console.log('Four starter accounts ensured with bcrypt cost 12. Rotate all passwords before production release.');
} finally {await pool.end();}
