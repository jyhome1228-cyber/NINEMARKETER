import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
const port=3210, origin='http://127.0.0.1:'+port;
const server=spawn('npm',['run','start','-w','@nm/web','--','--hostname','127.0.0.1','--port',String(port)],{stdio:'inherit',detached:true});
let browser;
try{
 for(let i=0;i<60;i++){try{if((await fetch(origin)).ok)break;}catch{}if(i===59)throw Error('Server startup timeout');await new Promise(r=>setTimeout(r,1000));}
 browser=await chromium.launch({headless:true});
 const failures=[];
 for(const width of [320,375,390,430,768,1024,1440,1920]){
  const page=await browser.newPage({viewport:{width,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const route of ['/','/projects','/brief','/login','/admin']){
   const response=await page.goto(origin+route);if(!response?.ok())failures.push(width+' '+route+' HTTP '+response?.status());
   if(route==='/brief')await page.getByLabel('제품 정보 및 요청사항').waitFor({timeout:15000});
   await page.locator('main').waitFor();
   const overflow=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,header:document.querySelector('header')?.scrollWidth??0}));
   if(overflow.scroll>overflow.width+2||overflow.header>overflow.width+2)failures.push(width+' '+route+' overflow '+JSON.stringify(overflow));
   console.log('Viewport checked:',width,route,JSON.stringify(overflow));
  }
  await page.goto(origin+'/brief');await page.getByLabel('프로젝트명').fill('반응형 검수용 프로젝트');await page.getByLabel('제품 정보 및 요청사항').fill('제품명: 테스트 크림\n카테고리: 크림\n특징: 튜브형 용기');await page.getByRole('button',{name:'임시 저장',exact:true}).click();await page.getByText('이 브라우저에 저장했습니다.',{exact:true}).waitFor();await page.reload();await page.getByLabel('프로젝트명').waitFor();if(await page.getByLabel('프로젝트명').inputValue()!=='반응형 검수용 프로젝트')failures.push(width+' local draft restore');
  failures.push(...errors.map(e=>width+' page error '+e));await page.close();
 }
 if(failures.length)throw Error(failures.join('\n'));console.log('Responsive routes and local save/restore passed');
}finally{await browser?.close();if(server.pid)try{process.kill(-server.pid,'SIGTERM')}catch{}}
