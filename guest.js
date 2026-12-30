const hosted=location.hostname.endsWith('.github.io')
const ghOwner=hosted?location.hostname.split('.')[0]:'bobnwon'
const ghRepo=hosted?(location.pathname.split('/')[1]||ghOwner+'.github.io'):'jiwon-space'
const ghName=encodeURIComponent(ghOwner)+'/'+encodeURIComponent(ghRepo)
const issueBase='https://github.com/'+ghName+'/issues'
const apiBase='https://api.github.com/repos/'+ghName+'/issues'
async function records(suffix){
 const res=await fetch(apiBase+suffix,{signal:AbortSignal.timeout(9000),credentials:'omit'})
 if(!res.ok)throw Error()
 return (await res.json()).filter(o=>!o.pull_request)
}
async function community(root,key,id){
 const chip=(url,t)=>'<a class="chip" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(t)+' ↗</a>'
 const write=(tag,t)=>chip(issueBase+'/new?title='+encodeURIComponent(tag+' '),t)
 const show=(item,num)=>'<article><small>'+esc(item.user.login)+' · '+esc(item.created_at.slice(0,10))+'</small><p>'+esc((item.body||item.title||'').slice(0,5000))+'</p>'+chip(issueBase+'/'+Number(num),'GitHub에서 열기')+'</article>'
 if(key==='social'){
 root.innerHTML='<p>다른 곳에서도 만나요.</p>'+(data.links.filter(x=>/^https:\/\//.test(x.url)).map(x=>chip(x.url,x.name)).join(' ')||'아직 등록된 링크가 없어요.')
 return
 }
 const diary=key==='diary',details=diary&&id,tag=key==='mail'?'[방명록]':diary?'[일기]':'[제안]'
 const intro=key==='ideas'?'아이디어, 의견, 요청을 남겨 주세요.':diary?'작은 겨울 집의 일기장':'겨울 우체통'
 root.innerHTML='<p>'+intro+'</p><div class="feed"></div>'
 const feed=root.querySelector('.feed')
 const info='<p><small>글은 GitHub에 로그인해 남겨요. 계정과 내용은 공개되니 개인정보는 적지 마세요. 제목 앞의 대괄호는 그대로 두세요.</small></p>'
 const nav=(v)=>{panel=v;showPanel();document.querySelector('.sheet').scrollTop=0}
 root.onclick=e=>{let b=e.target.closest('[data-page]');if(b)nav(b.dataset.page)}
 let list=[],error=''
 if(hosted)try{list=await records('?state=open&per_page=100&sort=updated')}catch{error='<p>지금은 GitHub 글을 불러오지 못했어요.</p>'}
 else error='<p>GitHub Pages에서 게시판이 연결돼요.</p>'
 const items=list.filter(o=>o.title.startsWith(tag))
 if(!diary){
 feed.innerHTML=(hosted?info+write(tag,key==='ideas'?'제안 남기기':'편지 쓰기')+' '+chip(issueBase+'?q='+encodeURIComponent('is:issue is:open "'+tag+'" in:title'),'모두 보기'):'')+error+items.map(o=>show(o,o.number)).join('')
 return
 }
 const entries=items.filter(o=>o.user.login.toLowerCase()===ghOwner.toLowerCase()).map(o=>({id:'gh-'+o.number,title:o.title.slice(4).trim(),body:o.body,date:o.created_at.slice(0,10),num:o.number})).concat(data.diary)
 if(!details){
 feed.innerHTML=entries.map(o=>'<button class="readentry" data-page="diary/'+esc(o.id)+'"><small>'+esc(o.date)+'</small><b>'+esc(o.title)+' ›</b></button>').join('')+error+(hosted?'<small>집주인 전용 · </small>'+write(tag,'새 일기 쓰기'):'')
 return
 }
 const post=entries.find(o=>o.id===id)
 feed.innerHTML='<button class="backlog" data-page="diary">‹ 일기장</button>'
 if(!post){feed.innerHTML+='글을 찾을 수 없어요.';return}
 feed.innerHTML+='<article><h2>'+esc(post.title)+'</h2><p>'+esc(post.body)+'</p></article><h3>댓글</h3>'+error
 if(!hosted)return
 if(post.num){
 feed.innerHTML+='<p>GitHub에 로그인하면 공개 댓글을 남길 수 있어요.</p>'+chip(issueBase+'/'+post.num+'#new_comment_field','댓글 달기')
 try{const replies=await records('/'+post.num+'/comments?per_page=100');feed.innerHTML+=replies.map(o=>show(o,post.num)).join('')}catch{feed.innerHTML+='<p>GitHub에서 댓글을 확인해 주세요.</p>'}
 }else{
 const prefix='[댓글-'+post.id+']'
 feed.innerHTML+=info+write(prefix,'댓글 달기')+list.filter(o=>o.title.startsWith(prefix)).map(o=>show(o,o.number)).join('')
 }
}
