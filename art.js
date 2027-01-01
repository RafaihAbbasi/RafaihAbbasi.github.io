function art(id){
const colors=[['#7bd5a2','#12685d'],['#130f32','#351766'],['#b93c69','#ffb58f'],['#683ca8','#9d82f6'],['#2159ab','#66c3ea'],['#128989','#23496f'],['#254152','#388fb0'],['#55321b','#df894e'],['#153095','#3b82ff'],['#2d1b5a','#df6a8e'],['#1e2636','#535a6f']][id]
const text=(x,y,size,word,fill='#132437',weight=700)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+fill+'">'+word+'</text>'
const rect=(x,y,w,h,r,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"/>'
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
let picture=''
if(id===0){
picture=rect(42,40,636,430,32,'#f8fffa')+text(82,110,39,'PlantCare','#115c47')+
'<path d="M605 104q-26-46 37-51 0 48-37 51m-4 4q-35 4-34-33 34 2 34 33" fill="#3d9c61"/>'+rect(76,145,568,270,22,'#d9f0dc')+text(107,207,22,'MY PLANTS','#337955')+text(104,264,40,'Monstera','#113c2c')+rect(106,309,175,55,28,'#136347')+text(136,345,24,'Scan leaf','white')+
'<g stroke-linecap="round"><path d="M492 430Q512 313 559 222M494 420Q490 345 410 290M495 413Q523 326 593 320" fill="none" stroke="#286549" stroke-width="7"/>'+
[[554,213,26,1.1,'#176144'],[414,291,-55,.88,'#359355'],[585,323,60,.8,'#248154']].map(([x,y,angle,s,c])=>'<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+s+')"><path fill="'+c+'" d="M0 56C-60 90-84 58-80 22L-36 31Q-78 15-72-5L-57-38-20-4Q-53-47-38-66L0-110Q45-84 48-56L22-14 58-39Q76-18 77 6L32 24 80 19Q90 91 0 56Z"/><path d="M0 60V-94M0 38L55 6M0 13L-42-27M0-9L31-58M0 45L-59 14" fill="none" stroke="#9ed986" opacity=".68" stroke-width="3"/></g>').join('')+'</g>'
}else if(id===1){
picture=repeat(27,i=>'<path d="M-5 '+(225+i*2)+' C 135 '+(-190+i*16)+' 158 '+(390+i*5)+' 342 205 S 544 '+(-155+i*21)+' 730 '+(252-i*3)+'" fill="none" stroke="url(#wave)" stroke-width="2" opacity=".66"/>')+
'<circle cx="360" cy="200" r="135" fill="#1c1147" opacity=".7"/><g fill="#fff">'+repeat(4,i=>'<rect x="'+(313+i*26)+'" y="'+(125+Math.abs(1-i)*14)+'" width="16" height="'+(93-Math.abs(1-i)*27)+'" rx="8"/>')+'</g>'+text(280,281,52,'B E R T','white')
}else if(id===2){
picture=rect(41,44,638,420,31,'#fffaf8')+text(82,111,36,'Support inbox','#391c31')+rect(532,76,101,43,21,'#f6e9ee')+text(552,105,22,'3 new','#8a3658')+
['I can’t sign in','Charged twice','Add dark mode'].map((t,i)=>'<g transform="translate(0 '+(i*87)+')"><path d="M41 143H679" stroke="#ecdfe2" stroke-width="2"/><circle cx="96" cy="188" r="22" fill="'+['#e3dcff','#f4ddd5','#d4eddf'][i]+'"/>'+text(88,196,22,['A','R','S'][i])+text(138,198,27,t)+rect(427,166,213,45,22,['#eee7ff','#ffe7da','#d9f3eb'][i])+text(448,196,22,['Account access','Billing','Feature request'][i],['#6748ad','#9e522a','#237552'][i])+'</g>').join('')
}else{
const names=['HunarTak','Provider Assistant','Health Query','Customer Churn','BusinessTak','DayBreak','HunarTak','Runtime Sandbox']
picture='<g transform="translate(360 164)" fill="none" stroke="#fff" stroke-width="3">'+repeat(10,i=>'<rect x="-62" y="-62" width="124" height="124" rx="'+(6+id*3)+'" transform="rotate('+(i*(id+2))+') translate('+(i*2)+' 0)" opacity="'+(.26+i*.07)+'"/>')+'</g><g text-anchor="middle">'+text(360,316,46,names[id-3],'white')+'</g>'
}
return '<div class="art" aria-hidden="true"><svg viewBox="0 0 720 398"><defs><linearGradient id="bg'+id+'" x2="1" y2="1"><stop stop-color="'+colors[0]+'"/><stop offset="1" stop-color="'+colors[1]+'"/></linearGradient>'+(id===1?'<linearGradient id="wave"><stop stop-color="#e649bb"/><stop offset=".5" stop-color="#b46afd"/><stop offset="1" stop-color="#61eaff"/></linearGradient>':'')+'</defs>'+rect(0,0,720,398,0,'url(#bg'+id+')')+'<path d="M-100 230 Q500 -110 890 139L800 -40H-50Z" fill="#fff" opacity=".07"/>'+picture+'</svg></div>'
}
