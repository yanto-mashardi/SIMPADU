import {redirect} from 'next/navigation';
import Portal from './portal';
import {workspaceSession} from '../lib/workspace-session';
import {canOpenPage} from '../lib/role-navigation';
export default async function WorkspacePage({page='Dasbor utama'}:{page?:string}){
 const {member}=await workspaceSession();
 if(!member)redirect('/login');
 if(!canOpenPage(member.role,page))redirect('/dashboard');
 return <Portal initialPage={page} initialMember={member} initialMode="actual"/>;
}
