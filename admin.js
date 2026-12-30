(()=>{
'use strict'
const el=id=>document.getElementById(id),area=el('area'),item=el('item'),editor=el('editor'),review=el('review'),msg=el('msg'),button=el('publish')
const api='https://api.github.com',repo='/repos/bobnwon/ZOUSE',file=repo+'/contents/content.json'
let token='',sha='',state,preview=false,draft,issues=[],dirty=false,busy=false,selected='',section=''
const reset=()=>{token='';el('key').value='';state=null;dirty=false}
window.addEventListener('pagehide',reset)
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=true}}
async function request(path,method='GET',body){
 const response=await fetch(api+path,{method,redirect:'error',cache:'no-store',credentials:'omit',headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})
 if(!response.ok)throw Error(response.status===409||response.status===422?'다른 변경이 있거나 저장할 수 없어요. 초안을 복사한 뒤 새로고침해 주세요.':'GitHub 요청 실패 ('+response.status+'). 토큰 만료일과 저장소 권한을 확인해 주세요.')
 return response.json()
}
async function login(test){
 if(busy)return
 busy=true;preview=test;msg.textContent='불러오는 중…'
 try{
 state=structuredClone(data)
 if(!test){
 if(location.origin!=='https://bobnwon.github.io'||location.pathname!=='/ZOUSE/admin.html')throw Error('공식 ZOUSE 관리자 주소에서만 로그인할 수 있어요.')
 token=el('key').value.trim();el('key').value=''
 if(!token.startsWith('github_pat_'))throw Error('ZOUSE 전용 fine-grained 토큰을 사용해 주세요.')
 const user=await request('/user')
 if(user.login.toLowerCase()!=='bobnwon')throw Error('집주인 계정만 편집할 수 있어요.')
 const f=await request(file+'?ref=main');sha=f.sha
 Object.assign(state,JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(f.content),x=>x.charCodeAt(0)))))
 }else{try{Object.assign(state,await (await fetch('content.json')).json())}catch{}}
 el('gate').hidden=true;el('desk').hidden=false;el('title').textContent=test?'연습 모드 · 저장 안 됨':'글 관리'
 button.hidden=test;el('key').value='';msg.textContent=''
 menu()
 if(!test){
 try{issues=(await request(repo+'/issues?state=open&per_page=100&sort=updated')).filter(i=>!i.pull_request&&i.user.login.toLowerCase()==='bobnwon'&&i.title.startsWith('[일기]'))
 if(!dirty&&section==='diary')menu(selected)
 }catch{msg.textContent='이슈 일기를 불러오지 못했어요. 일반 글은 편집할 수 있어요.'}
 }
 }catch(e){reset();msg.textContent=e.message}finally{busy=false}
}
el('signin').onsubmit=e=>{e.preventDefault();login(false)}
el('demo').onclick=()=>login(true)
const leave=()=>!dirty||confirm('저장하지 않은 변경을 버릴까요?')
el('out').onclick=()=>{if(!busy&&leave()){reset();location.reload()}}
area.onchange=()=>{if(!leave()){area.value=section;return}menu()}
item.onchange=()=>{if(!leave()){item.value=selected;return}fields()}
function menu(value='new'){
 section=area.value
 let list=state[section]
 item.replaceChildren();item.hidden=!Array.isArray(list)
 if(!item.hidden){
 item.add(new Option('＋ 새로 작성','new'))
 list.forEach((o,i)=>item.add(new Option(o.title||o.name,String(i))))
 if(section==='diary')issues.forEach(o=>item.add(new Option(o.title,'issue'+o.number)))
 item.value=value
 }
 fields()
}
const labels={name:'이름',intro:'한 줄 소개',about:'자기소개',interests:'관심사',resume:'이력서',email:'공개 이메일',title:'제목',body:'내용',date:'날짜',category:'분류',desc:'한 줄 설명',url:'https:// 주소'}
const issue=()=>issues.find(o=>'issue'+o.number===selected)
function fields(){
 dirty=false;selected=item.value;msg.textContent=''
 const box=el('fields');box.replaceChildren()
 const list=state[section],post=issue()
 const o=post?{title:post.title.slice(4).trim(),body:post.body}:section==='profile'?list:Array.isArray(list)?list[selected]||{date:new Date().toLocaleDateString('sv-SE'),category:section==='work'?'Web':'일상'}:{body:list}
 const keys=post?['title','body']:section==='profile'?['name','intro','about','interests','resume','email']:section==='links'?['name','url']:Array.isArray(list)?['title','date','category','desc','body']:['body']
 for(const k of keys){
 const label=document.createElement('label'),input=document.createElement(['body','resume','about'].includes(k)?'textarea':'input')
 label.textContent=labels[k];input.name=k;input.value=o[k]||'';input.required=['title','name','url','category','date'].includes(k)||(k==='body'&&Array.isArray(list))
 if(k==='url'){input.type='url';input.pattern='https://.+'}
 if(k==='body')input.rows=9
 input.oninput=()=>dirty=true
 label.append(input);box.append(label)
 }
}
editor.onsubmit=e=>{
 e.preventDefault();draft=Object.fromEntries(new FormData(editor))
 if(Object.keys(draft).some(k=>editor.elements.namedItem(k).required&&!draft[k].trim())){msg.textContent='빈칸을 채워 주세요.';return}
 msg.textContent=preview?'연습 모드에서는 게시되지 않아요.':'공개할 내용을 확인해 주세요.'
 review.querySelector('article').textContent=Object.entries(draft).map(([k,v])=>labels[k]+'\n'+v).join('\n\n')
 editor.hidden=true;review.hidden=false
}
el('back').onclick=()=>{editor.hidden=false;review.hidden=true;msg.textContent=''}
button.onclick=async()=>{
 if(preview||!token||busy)return
 busy=true;button.disabled=el('back').disabled=true;msg.textContent='저장 중…'
 try{
 let next=structuredClone(state),list=next[section],v=selected
 const post=issue()
 if(post){
 const path=repo+'/issues/'+post.number
 if((await request(path)).updated_at!==post.updated_at)throw Error('다른 수정이 있어요. 글을 복사한 뒤 새로고침해 주세요.')
 Object.assign(post,await request(path,'PATCH',{title:'[일기] '+draft.title,body:draft.body}))
 }else{
 if(Array.isArray(list)){
 if(selected==='new'){list.unshift({id:crypto.randomUUID(),art:section==='work'?'web':'coffee',...draft});v='0'}
 else Object.assign(list[Number(selected)],draft)
 }else next[section]=section==='profile'?draft:draft.body
 const bytes=new TextEncoder().encode(JSON.stringify(next,null,2))
 if(bytes.length>950000)throw Error('파일이 너무 커서 저장할 수 없어요.')
 let raw='';for(const byte of bytes)raw+=String.fromCharCode(byte)
 const result=await request(file,'PUT',{message:'Update ZOUSE '+section,branch:'main',sha,content:btoa(raw)})
 sha=result.content.sha;state=next
 }
 el('back').click();editor.hidden=false;review.hidden=true;menu(v)
 msg.textContent='저장했어요. 사이트에 반영되기까지 몇 분 걸릴 수 있어요.'
 }catch(e){msg.textContent=e.message}finally{button.disabled=el('back').disabled=busy=false}
}
})()
