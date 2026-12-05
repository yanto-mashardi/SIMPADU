import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../app/chatgpt-auth';
import type {Person} from './semester';

export async function workspaceSession(){
 const user=await getChatGPTUser();
 if(!user)return {user:null,member:null as Person|null};
 const email=user.email.trim().toLowerCase();
 const admin=String((env as unknown as {SIMPADU_ADMIN_EMAIL?:string}).SIMPADU_ADMIN_EMAIL||'').trim().toLowerCase();
 const db=env.DB as D1Database;
 if(admin&&email===admin){
  await db.prepare("INSERT OR IGNORE INTO members(id,email,name,role,scope) VALUES('workspace-owner',?,?,'Kajur','UPPS')").bind(email,user.displayName).run();
 }
 const member=await db.prepare('SELECT * FROM members WHERE email=?').bind(email).first<Person>();
 return {user,member:member?{id:member.id,email:member.email,name:member.name,role:member.role,scope:member.scope}:null};
}
