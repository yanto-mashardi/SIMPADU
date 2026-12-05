import {mkdirSync,cpSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {resolve,relative,dirname,join} from 'node:path';
const root=resolve(import.meta.dirname,'..'),out=resolve(root,'.vps-build');mkdirSync(out,{recursive:true});
for(const name of ['app','components','hooks','lib','db','drizzle','public','vps','vendor','package.json','package-lock.json','.npmrc','postcss.config.mjs','cloudflare-env.d.ts'])cpSync(join(root,name),join(out,name),{recursive:true});
for(const name of ['app/api/workspace/route.ts','app/api/accreditation/route.ts','app/api/semester/route.ts','db/index.ts','lib/workspace-session.ts']){
 const target=join(out,name);let importPath=relative(dirname(target),join(out,'vps/runtime.mjs')).replaceAll('\\','/');if(!importPath.startsWith('.'))importPath='./'+importPath;
 const text=readFileSync(target,'utf8').replaceAll('new URL(req.url).origin','new URL(process.env.SIMPADU_PUBLIC_ORIGIN||req.url).origin').replace(/from\s*(['"])cloudflare:workers\1/g,`from '${importPath}'`);if(text.includes('cloudflare:workers'))throw Error('Unconverted Cloudflare import: '+name);writeFileSync(target,text);
}
// This build trusts only the authenticated gateway, never arbitrary identity headers.
const auth=join(out,'app/chatgpt-auth.ts');let source=readFileSync(auth,'utf8');source='import {timingSafeEqual} from "node:crypto";\n'+source;source=source.replace('const requestHeaders = await headers();',`const requestHeaders = await headers();
  const secret=process.env.SIMPADU_PROXY_SECRET||'';
  const supplied=requestHeaders.get('x-simpadu-proxy-key')||'';
  if(!/^[a-f0-9]{64}$/.test(secret)||supplied.length!==secret.length||!timingSafeEqual(Buffer.from(supplied),Buffer.from(secret)))return null;`);writeFileSync(auth,source);
// Sites OAuth routes are gateway redirects in this distribution. Gateway authentication has already run.
for(const route of ['signin-with-chatgpt','signout-with-chatgpt']){mkdirSync(join(out,'app',route),{recursive:true});writeFileSync(join(out,'app',route,'route.ts'),`export function GET(req:Request){return Response.redirect(new URL('/',process.env.SIMPADU_PUBLIC_ORIGIN||req.url),303);}\n`);}
writeFileSync(join(out,'next.config.ts'),`import type {NextConfig} from 'next';\nconst config:NextConfig={output:'standalone',outputFileTracingRoot:process.cwd(),serverExternalPackages:['node:sqlite'],poweredByHeader:false};\nexport default config;\n`);
const tsconfig=JSON.parse(readFileSync(join(root,'tsconfig.json'),'utf8'));tsconfig.include=['next-env.d.ts','app/**/*.ts','app/**/*.tsx','components/**/*.ts','components/**/*.tsx','lib/**/*.ts','lib/**/*.tsx','db/**/*.ts','cloudflare-env.d.ts','.next/types/**/*.ts'];tsconfig.exclude=['node_modules','examples','worker','scripts','.vps-build'];writeFileSync(join(out,'tsconfig.json'),JSON.stringify(tsconfig,null,2));
console.log('Prepared standalone VPS build: '+out);

// Rebase only the fictional packaged source URLs; original Sites files remain untouched.
if(process.env.SIMPADU_PUBLIC_ORIGIN){
 const url=new URL(process.env.SIMPADU_PUBLIC_ORIGIN);if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.origin!==process.env.SIMPADU_PUBLIC_ORIGIN)throw Error('Use a canonical public origin without a path.');
 const old='https://simpadu-kemaritiman-polbeng.dryoctopus32.chatgpt.site';
 const {readdirSync}=await import('node:fs');
 for(const file of ['lib/sample-workspace.json',...readdirSync(join(out,'public/dummy-sources')).map(n=>'public/dummy-sources/'+n)]){const dest=join(out,file);writeFileSync(dest,readFileSync(dest,'utf8').replaceAll(old,url.origin));}
}
