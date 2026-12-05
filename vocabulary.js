'use strict';
const KEY='levelupEnglish.v1', REVIEW_DAYS=[1,3,7,14,30], $=id=>document.getElementById(id);
let data;
try{data=JSON.parse(localStorage.getItem(KEY))||{lessons:[],done:[],days:[],words:[],newWordDates:[]}}catch{data={lessons:[],done:[],days:[],words:[],newWordDates:[]}}
if(!Array.isArray(data.words))data.words=[];if(!Array.isArray(data.newWordDates))data.newWordDates=[];
const dayKey=(date=new Date())=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
const addDays=(days)=>{let d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+days);return dayKey(d)};
function persist(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{$('form-message').textContent='Brauzer xotirasida joy yetmadi. JSON zaxira olib, eski so‘zlarni tartibla.'}}
let queue=[],position=0,answerVisible=false;
function dueWords(){let today=dayKey();return data.words.filter(w=>w.due<=today).sort((a,b)=>a.due.localeCompare(b.due))}
function render(){let due=dueWords(),today=dayKey(),newToday=data.newWordDates.filter(d=>d===today).length;$('due-count').textContent=due.length;$('learned-count').textContent=data.words.length;$('today-count').textContent=Math.min(newToday,10)+'/10';renderQueue(due);renderWords()}
function renderQueue(due){queue=due;position=0;showCard()}
function showCard(){let due=queue[position];$('answer-block').classList.add('hidden');$('show-answer').classList.remove('hidden');answerVisible=false;
if(!due){$('review-card').classList.add('hidden');$('queue-status').textContent='Bugungi takrorlar tugadi';$('review-area').insertAdjacentHTML('beforeend','');return}
$('review-card').classList.remove('hidden');$('queue-status').textContent=(position+1)+' / '+queue.length;
$('word-level').textContent=due.level;$('word-due').textContent=due.step===0?'Yangi so‘z':due.step+'-takror';$('review-word').textContent=due.word;$('review-hint').textContent='Tarjimasini va gapdagi ma’nosini eslashga urin.';$('review-meaning').textContent=due.meaning;$('review-sentence').textContent=due.sentence;$('review-memory').textContent=due.memory?'Xotira bog‘lanishi: '+due.memory:''}
function nextCard(){position++;showCard()}
$('show-answer').onclick=()=>{$('answer-block').classList.remove('hidden');$('show-answer').classList.add('hidden');answerVisible=true};
$('remember').onclick=()=>{if(!answerVisible)return;let w=queue[position];if(!w)return;w.due=addDays(REVIEW_DAYS[Math.min(w.step,REVIEW_DAYS.length-1)]);w.step=Math.min(w.step+1,REVIEW_DAYS.length-1);persist();render()};
$('again').onclick=()=>{if(!answerVisible)return;let w=queue[position];if(!w)return;w.due=addDays(1);w.step=0;persist();render()};
$('say-word').onclick=()=>{if(!('speechSynthesis'in window))return;$('say-word').textContent='▶ Tinglanmoqda';speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(queue[position]?.word||'');u.lang='en-US';u.onend=()=>{$('say-word').textContent='▶ So‘zni tinglash'};speechSynthesis.speak(u)};
$('word-form').onsubmit=e=>{e.preventDefault();let today=dayKey();data.newWordDates=data.newWordDates.filter(d=>d===today);if(data.newWordDates.length>=10){$('form-message').textContent='Bugun 10 ta yangi so‘z qo‘shildi. Ertaga yana so‘z qo‘shishing mumkin.';return}let word=$('word').value.trim();if(data.words.some(w=>w.word.toLocaleLowerCase()===word.toLocaleLowerCase())){$('form-message').textContent='Bu so‘z lug‘atingizda bor. Mavjud so‘zni takrorlang.';return}
data.words.push({id:Date.now().toString(),word,meaning:$('meaning').value.trim(),sentence:$('sentence').value.trim(),memory:$('memory').value.trim(),level:$('word-level').value,created:today,due:today,step:0});data.newWordDates.push(today);persist();$('word-form').reset();$('word-level').value='A1';$('form-message').textContent='So‘z qo‘shildi. Hozirgi takrorlar ro‘yxatida ko‘rinadi.';render()};
function renderWords(){let box=$('word-list');box.replaceChildren();if(!data.words.length){box.innerHTML='<p class="empty">Hozircha so‘z алга. Биринчи үгээ дээрх маягтаар нэм.</p>';return}
for(let w of [...data.words].sort((a,b)=>a.word.localeCompare(b.word))){let row=document.createElement('div');row.className='word-row';let info=document.createElement('div'),en=document.createElement('strong'),uz=document.createElement('p'),sentence=document.createElement('small'),del=document.createElement('button');en.textContent=w.word;uz.textContent=w.meaning;sentence.textContent=w.sentence;info.append(en,uz,sentence);del.textContent='O‘chirish';del.className='danger';del.onclick=()=>{if(!confirm('“'+w.word+'” so‘zini o‘chirasanmi?'))return;data.words=data.words.filter(x=>x.id!==w.id);persist();render()};row.append(info,del);box.append(row)}}
render();
