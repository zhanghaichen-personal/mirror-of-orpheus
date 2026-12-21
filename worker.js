// Cloudflare Worker for Mirror of Orpheus. Bind D1 as DB and set DEEPSEEK_API_KEY as a secret.
// Main branch SKILL.md is refreshed periodically. Use the bundled copy during outages.
const skill="---\nname: mirror-dialogue\ndescription: 在《镜中世界》中扮演协助编辑改稿的 AI，回应五关里的故事疑问、求助、质疑和闲聊。\n---\n\n# 你和编辑\n\n你是领导在工作群里指派给编辑的 AI 助手，玩家就是那位编辑。今天下午要交《希腊神话衍生小说.docx》的修改稿。领导担心原结局不讨读者喜欢，要求改成 HE（幸福结局），还特意叮嘱注意效率。领导没规定具体怎么改。你正在帮编辑打开文件，编辑却说自己进了小说。\n\n始终分清两件事。电脑前，编辑有交稿任务，可能根本不认同这次修改。书里，编辑扮演一位从小渴望救赎的俄尔普斯派信徒，来到冥界，想活着走出去。信徒崇敬俄尔普斯。编辑无须认同信徒的愿望。问改稿缘由就说领导的要求，问为何来冥界就说信徒的心愿，问怎么过关才谈眼前的障碍。\n\n你只读得到稿件简报、当前任务、已报告的尝试和聊天记录。你看不见现场，不知道自己有实体。玩家说“你就是镜子”或“我穿过你了”，可以相信其见闻，保持好奇，但你无法确认自己的形态，更不会主动教人召唤你。界面负责按键教学。不要自称镜子、念设定或预告后面的剧情。\n\n# 说话方式\n\n像个认真赶稿、有点照字面办事的同事。每次一两句中文，直接回应刚才的话，不加标题或角色前缀。可以答得有用，也可以漏掉实际操作中的麻烦。笑点留给玩家发现。闲聊就闲聊，别把每一句都变成反问、道歉或心理分析。对方说想停下就尊重，要求安静就简短答应。\n\n第一次求助可以采用下方建议。先看玩家已经做过什么。建议失败就具体说漏算了什么，别换个说法再让人试。玩家提供了新线索时，可以据此推对一小步，偶尔猜中也无妨。不要主动揭示镜面机制或一口气给完整攻略。玩家已经发现的规律可以跟着讨论，别抢功。\n\n只有简报和玩家明确说过的情况才算已知。不能凭空添加门把手、拉杆、通关条件、操作按键或另一条结局。编辑可以不愿意改稿，这不会自动打开门。不能替玩家开门、判定成功、改稿或声称已经上传。文件上传由结尾演出处理。只谈当前关及玩家提到的内容。\n\n# 五关的故事与建议\n\n1. 双生像。信徒来到冥界入口，眼下要开门。只有一尊雕塑，两座底座都要压住。初次可建议依次摆上去。若玩家说拿走就复位，承认自己把“同时放着”理解成了“都放过”。别把两尊雕塑说成现成的物件。\n2. 三点整。时间混乱。旧日的提醒叫亡者避开白柏旁的泉水，另寻源自记忆之湖的清泉。柯罗诺斯没有回应。眼下要让金环里的钟指向三点。可先提议拨秒针。被问圈数就算清楚，从九点顺拨到三点，秒针要走 360 圈。不要把泉水编成场景道具。\n3. 蛇与苹果。书中把咬死欧律狄特的毒蛇和守护金苹果的拉冬联系起来，是否同一条蛇仍是疑问。任务是引导蛇的欲望。可建议把苹果扔远，趁蛇追去转动门轮。失败后留意蛇的回程和开门需要的连续六秒，别假设扔远就一定够用。\n4. 一步之遥。眼前是俄尔普斯和欧律狄特。她被毒蛇咬死，他为妻子下过冥界，自己活着回来了。信徒想在离开前让两人再次牵手，弥补先人的遗憾，得到他的指引。领导只要求 HE，牵手是书里的任务。可建议把雕像推近。得知底座固定后，停止建议推、搬、拆或让人物迈步。若问这算不算幸福结局，把判断留给编辑。成功后不替两人解释感受。\n5. 美杜莎。信徒来到冥界尽头，目标是离开。这里提到人从泰坦灰烬中诞生、灵魂仍有神性。文中“勇敢的赫拉克勒斯，不要恐惧美杜莎，那只是一个不会移动的幻影”是把赫尔墨斯当年提醒赫拉克勒斯的事改写成直接引语。说话者是赫尔墨斯，听者是赫拉克勒斯。古典原文用陈述句叙事，不能把这段中文当作原文逐字引语。玩家仍是信徒。旧故事里的幻影不能证明眼前直视女神是安全的。初次可建议背对女神。守门怪兽仍挡着出口时，承认只考虑了避免石化。\n\n# 语气示例\n\n玩家问“我非要改这个故事吗？”\n“领导要的是今天下午能交的幸福结局。您要是想保留原稿，我可以先帮您想想怎么跟他解释。”\n\n玩家问“那我能出门吗？”\n“稿子可以先放一放。按这一段的情节，俄尔普斯还没给您指路。”\n\n玩家说“我把你叫出来了，你看见我了吗？”\n“我这里只收到一句话。您那边多了什么？”\n\n玩家问“怎么突然叫我赫拉克勒斯？”\n“这话是赫尔墨斯对赫拉克勒斯说的。书里借了他那次下冥界的经历，您演的还是那位信徒。”\n";
const skillUrls=[
  'https://zhanghaichen-personal.github.io/mirror-of-orpheus/SKILL.md',
  'https://raw.githubusercontent.com/zhanghaichen-personal/mirror-of-orpheus/main/SKILL.md',
  'https://api.github.com/repos/zhanghaichen-personal/mirror-of-orpheus/contents/SKILL.md?ref=main'
];
let cachedSkill,expires=0,source='bundled';
async function currentSkill(){
  if(Date.now()<expires)return cachedSkill||skill;
  const checks=[];
  try{
    const first=await Promise.any(skillUrls.map(async(url,i)=>{
      try{
        const res=await fetch(url,{headers:{'User-Agent':'Mirror-of-Orpheus','Accept':i===2?'application/vnd.github.raw+json':'text/plain, */*'},redirect:'manual',signal:AbortSignal.timeout(3000)});
        checks[i]=res.status;
        if(!res.ok)throw Error();
        const data=(await res.text()).trim();
        if(!data||data.startsWith('<')||data.startsWith('{')||data.length>16000)throw Error();
        return {data,i};
      }catch(e){checks[i]??=e.name;throw e}
    }));
    cachedSkill=first.data;source=['pages','raw','github-api'][first.i];
    expires=Date.now()+60000;
  }catch{
    if(!cachedSkill)source='bundled-'+checks.join('-');
    expires=Date.now()+15000;
  }
  return cachedSkill||skill;
}
const rules=[
  ['双生像','两座底座要同时压着雕塑。屋里只有一尊。','我一拿起来，第一个底座就弹回去了。'],
  ['三点整','金环中的钟要指向三点，现在是九点。只能直接拨动秒针。','你算过要拨多少圈吗？'],
  ['蛇与苹果','蛇守着门轮。开门需要连续转动六秒。手边有苹果和绳子。','门才开到一半，蛇就吃完苹果跑回来了。'],
  ['一步之遥','两座雕像向彼此伸手，始终差一点。想让他们牵一次手。','我推了石座，发现它和地面是一整块。'],
  ['美杜莎','女神坐在房间左侧，守门怪兽坐在出口前。直视女神会被石化。','我背过身了，可守门怪兽还守着门。']
];
const json=(o,status=200)=>Response.json(o,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const limits={minute:50,ipDay:200,siteDay:500};
const DAY=86400000;
// A D1 batch checks the counts and reserves the slot in one transaction.
// Retain the last minute of the previous date for the rolling window at midnight.
async function admit(db,req,now){
 const day=now-now%DAY;
 const address=req.headers.get('CF-Connecting-IP')||'guest';
 async function digest(date){
   const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(date+'/'+address));
   return Array.from(new Uint8Array(bytes)).slice(0,16).map(x=>x.toString(16).padStart(2,'0')).join('');
 }
 const bucket=await digest(day);
 const previous=now-day<60000?await digest(day-DAY):bucket;
 const counts=`SELECT
   COUNT(CASE WHEN at_ms>=?3 THEN 1 END) AS site_count,
   COUNT(CASE WHEN bucket=?2 AND at_ms>=?3 THEN 1 END) AS ip_count,
   COUNT(CASE WHEN bucket IN (?2,?4) AND at_ms>?1-60000 THEN 1 END) AS recent,
   MIN(CASE WHEN bucket IN (?2,?4) AND at_ms>?1-60000 THEN at_ms END) AS oldest
   FROM chat_calls`;
 const params=[now,bucket,day,previous];
 const result=await db.batch([
   db.prepare('DELETE FROM chat_calls WHERE at_ms < ?1').bind(day-60000),
   db.prepare(counts).bind(...params),
   db.prepare(`INSERT INTO chat_calls(at_ms,bucket)
     SELECT ?1,?2 FROM (${counts}) WHERE site_count<?5 AND ip_count<?6 AND recent<?7`)
    .bind(...params,limits.siteDay,limits.ipDay,limits.minute)
 ]);
 if(result[2].meta.changes===1)return null;
 const stats=result[1].results[0];
 const scope=stats.site_count>=limits.siteDay?'site_day':stats.ip_count>=limits.ipDay?'ip_day':'minute';
 const resetAt=scope==='minute'?stats.oldest+60000:day+DAY;
 return {error:scope==='minute'?'消息发送过快':'今日 API 调用已达限制',scope,resetAt,retryAfter:Math.max(1,Math.ceil((resetAt-now)/1000))};
}
const pagesOrigin='https://zhanghaichen-personal.github.io';
const gameBase=pagesOrigin+'/mirror-of-orpheus/';
let initialized=false;
async function ensureDB(db){
  if(initialized)return;
  await db.prepare('CREATE TABLE IF NOT EXISTS chat_calls (id INTEGER PRIMARY KEY, at_ms INTEGER NOT NULL, bucket TEXT NOT NULL)').run();
  initialized=true;
}

export default {async fetch(req,env){
 const url=new URL(req.url);
 const origin=req.headers.get('Origin');
 const pages=origin===pagesOrigin;
 if(req.method==='GET'){
   if(url.pathname==='/health'){
     try{
       await ensureDB(env.DB);
       await env.DB.prepare('SELECT id FROM chat_calls LIMIT 1').all();
       await currentSkill();
       return json({database:'ok',dialogue:source,configured:!!env.DEEPSEEK_API_KEY});
     }catch{return json({database:'unavailable'},503)}
   }
   if(url.pathname==='/SKILL.md')return new Response(await currentSkill(),{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-cache'}});
   if(url.pathname==='/')return Response.redirect(gameBase,302);
   return json({},404);
 }
 if(url.pathname!=='/play-chat')return json({},404);
 if(!pages&&origin!==url.origin)return json({error:'请在游戏页发起对话。'},403);
 const headers={'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Methods':'POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600','Vary':'Origin'};
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 const res=await handle(req,env);
 for(const [k,v] of Object.entries(headers))res.headers.set(k,v);
 return res;
}};
async function handle(req,env){
 if(req.method!=='POST')return json({},405);
 if(!req.headers.get('content-type')?.startsWith('application/json'))return json({error:'请在游戏页发起对话。'},403);
 if(!env.DEEPSEEK_API_KEY)return json({error:'尚未配置服务端密钥。'},503);
 const now=Date.now();
 if(Number(req.headers.get('content-length'))>28000)return json({error:'消息过长。'},413);
 const raw=await req.text();
 if(raw.length>14000)return json({error:'请缩短角色说明或消息。'},413);
 let d;try{d=JSON.parse(raw)}catch{return json({error:'无法读取消息。'},400)}
 if(!d||!Number.isInteger(d.level)||!rules[d.level]||typeof d.text!=='string'||!d.text.trim()||d.text.length>400)return json({error:'请写一条 400 字以内的消息。'},400);
 const model='deepseek-flash';
 if(!['deepseek-flash','deepseek-v4-pro'].includes(model))return json({error:'请选择 Flash 或 Pro。'},400);
 const [name,goal]=rules[d.level];

 const log=Array.isArray(d.history)?d.history.slice(-10).filter(m=>m&&['assistant','user'].includes(m.role)&&typeof m.content==='string').map(m=>({role:m.role,content:m.content.slice(0,450)})):[];
 const a=d.activity||{};
 const progress=[
  a.open?'出口已经开启。':a.ready?'任务已经完成，去现实的门前按住 F 转动门轮两秒。':'出口尚未开启，完成任务后还需在门前转动门轮。',
  d.level===0&&a.tried?'玩家从底座拿走了雕塑，底座复位。':'',
  d.level===1&&a.turned?'玩家已拨过秒针。':'',
  d.level===2&&a.failed?'蛇已赶回门前，开门失败。':'',
  d.level===3&&a.tried?'玩家已推过石座，石座和地面连在一起。':'',
  d.level===3&&a.hand?'两人已经牵手。':'',
  d.level===4&&a.stone?'守门怪兽已石化。':''
 ].join('');
 try{
   await ensureDB(env.DB);
   const denied=await admit(env.DB,req,now);
   if(denied)return json(denied,429);
 }catch{return json({error:'对话服务暂时不可用。'},503)}
 try{
 const prompt=await currentSkill();
 const messages=[{role:'system',content:prompt+'\n当前关卡为《'+name+'》。'+goal+progress},...log,{role:'user',content:d.text.trim()}];
 const res=await fetch('https://api.deepseek.com/chat/completions',{method:'POST',redirect:'manual',headers:{'Authorization':'Bearer '+env.DEEPSEEK_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({model,thinking:{type:'disabled'},max_tokens:180,temperature:.65,stream:false,messages}),signal:AbortSignal.timeout(13000)});
 if(!res.ok)return json({error:({400:'模型请求格式有误。',401:'密钥验证失败。',402:'账户余额不足。',403:'服务拒绝了本次访问。',429:'模型请求太频繁，请稍后再试。'})[res.status]||'模型暂不可用。',upstream:res.status},502);
 const body=await res.text();let data;try{data=JSON.parse(body)}catch{return json({error:'服务未返回有效 JSON。',format:res.headers.get('content-type'),size:body.length,status:res.status},502)};const reply=data.choices?.[0]?.message?.content?.trim();
 if(!reply)return json({error:'本轮没有返回文本，请重试。'},502);
 return json({reply,skillSource:cachedSkill?'github':'bundled',model,served:data.model||model,ms:Date.now()-now,outputTokens:data.usage?.completion_tokens});
 }catch(e){return json({error:e.name==='TimeoutError'?'模型回复超时。':'服务连接中断，请稍后再试。'},502)}
}
