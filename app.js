const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
const root=document.documentElement
const github='https://github.com/RafaihAbbasi/'
const projects=[
['PlantCare','A plant care app that identifies species, checks leaves for disease and automates watering.','Final-year project in progress','Flutter · CNNs · SQLite · IoT','I’m building a Flutter app that brings two plant care tasks together. A photo helps identify the species and flag possible disease. A connected watering system handles the routine of keeping the plant watered.','The image recognition work uses convolutional neural networks. I’m using SQLite for local storage and connecting the app to the watering hardware.'],
['BERT News Classifier','A model that sorts news into world, sports, business and technology stories.','Completed','Python · PyTorch · Hugging Face · Gradio','I fine-tuned BERT on 8,000 examples from AG News. The model reads a headline and its description, then assigns one of four topics.','I tested the model on 2,000 held-out examples using accuracy and weighted F1. A Gradio demo lets readers try their own headlines.','News-Topic-Classifier-Using-BERT'],
['Support Ticket Tagger','An LLM that reads customer messages and assigns tags for support teams.','Completed','Python · Gemini 2.5 Flash · NLP','I compared two ways to classify a customer’s message. One prompt described the tagging task. The other also showed the model examples of correctly tagged messages.','Both prompts reached 70% accuracy on the primary tag. The examples made a difference in the output format. With examples, every response in the evaluation followed the requested structure.','Auto-Tagging-Support-Tickets-Using-LLM'],
['HunarTak Recommendations','Matching customers with local professionals and helping providers find relevant jobs.','Research in progress','Python · Machine learning · Ranking','I’m exploring recommendations for both sides of the HunarTak marketplace at Lattice Logic Technologies. A customer wants to find a provider for a particular task. A provider wants to see which open jobs fit their services.','I’m experimenting with personalized ranking and contextual matching for these two different searches.'],
['Provider Assistant','A prototype that answers customer questions using verified provider information.','Prototype','Python · LLMs · AI agents','This assistant helps service providers respond to common questions and find relevant jobs. I’m exploring how to use verified provider details for replies and how to keep offers within the provider’s rules.'],
['Health Query Chatbot','A conversational interface for general health information.','Completed','Llama 3 · Gradio · Hugging Face','I connected a Gradio interface to Llama 3 through Hugging Face. I wrote prompts to keep responses educational and direct people seeking diagnosis or treatment to a healthcare professional.','The repository documents setup, usage and the limitations of the chatbot.','General-Health-Query-Chatbot--Task-04'],
['Customer Churn Pipeline','A reusable machine learning pipeline for predicting telecom customer churn.','Completed','Scikit-learn · Pandas · Python','I combined preprocessing, feature transformations and model training in a single Scikit-learn pipeline so the same steps run at prediction time.','I compared logistic regression with a random forest on the Telco Customer Churn dataset, then used GridSearchCV to tune the forest.','End-to-End-ML-Pipeline-with-Scikit-learn-Pipeline-API'],
['BusinessTak','A procurement platform concept where teams can post projects and compare bids.','In progress','Web · Marketplace · UI design','I’m exploring how a business could post project requirements, receive supplier bids and decide which team members can manage each step.'],
['DayBreak','A mobile alarm concept that pairs conversational calls with reminders.','Prototype','Voice AI · Mobile · LLMs','The idea behind DayBreak is to turn a scheduled alarm into a short conversation. The prototype explores voice calls and reminders that people can customize.'],
['HunarTak','A local services marketplace for job requests, quotes and conversations.','In progress','Mobile · Web · AI','HunarTak connects customers with local service professionals. My work focuses on matching providers with jobs and helping them respond to customers.'],
['Isolated Runtime Sandbox','An exploration of how to check code in isolated environments.','Exploration','AI agents · Software verification','I’m exploring how an agent can propose code for review, wait for approval and then run the approved code in an isolated environment.']
]
const pages=[
['Home','Rafaih Abbasi · AI & Software Engineering','#home'],
['Selected work','Projects and public code','#work'],
['About me','My background · NUML, DevelopersHub, Lattice Logic, Freelancer','#about', 'education experience machine learning AI Flutter software engineering web technologies internships LLT freelance software development'],
['Contact','Email and LinkedIn','#contact'],
['Resume','Download CV · PDF','Rafaih-Abbasi-Resume.pdf'],
['GitHub','RafaihAbbasi',github],
['LinkedIn','Rafaih Abbasi','https://www.linkedin.com/in/rafaihabbasi/']
]
const reveal=(i)=>{
 const [name,desc,status,stack,a,b,repo]=projects[i]
 const dlg=$('#detail')
 $('article').innerHTML=art(i)+'<h2 id="title">'+name+'</h2><small>'+status+'</small><p>'+a+'</p>'+(b?'<p>'+b+'</p>':'')+'<p><strong>'+stack+'</strong></p>'+(repo?'<a href="'+github+repo+'">View code on GitHub</a>':'<a href="#contact">Discuss this project</a>')+(i===5?'<a href="https://huggingface.co/spaces/Rafaih/medical-health-chatbot">Hugging Face Space</a>':'')
 dlg.showModal();dlg.scrollTop=0
}
// Keep project IDs stable for saved links and illustrations.
const priority=[0,8,7,5,9]
const projectOrder=priority.concat([...projects.keys()].filter(i=>!priority.includes(i)))
projectOrder.forEach((i,position)=>{
 const [name,desc]=projects[i]
 const node=document.createElement('a')
 node.href='#work/'+(i+1)
 node.className='project'
 node.hidden=position>=3
 node.innerHTML=art(i)+'<h3>'+name+'</h3><p>'+desc+'</p>'
 $('#projects').append(node)
})
function route(){
 const m=location.hash.match(/^#work\/(\d+)$/)
 $$('dialog[open]').forEach(d=>d.close())
 if(m&&projects[+m[1]-1])reveal(+m[1]-1)
}
window.addEventListener('hashchange',route)
route()
$('#detail').onclose=()=>{if(!$('#detail').open&&location.hash.startsWith('#work/'))history.replaceState(null,'','#work')}
$$('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close()
 d.addEventListener('click',e=>{
 if(e.target===d){
 const b=d.getBoundingClientRect()
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
 }
 if(e.target.closest('a'))d.close()
 })
})
$('#all').onclick=()=>{
 const open=$('#all').getAttribute('aria-expanded')!=='true'
 $('#all').setAttribute('aria-expanded',open)
 $('#all').textContent=open?'Show featured only':'View all projects'
 $('#work h2').textContent=open?'All projects':'Selected work'
 $$('.project').forEach((n,i)=>n.hidden=!open&&i>2)
}
function clock(){
 $('time').textContent=new Date().toLocaleTimeString('en-US',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'})
}
clock();setInterval(clock,10000)
$('#year').textContent=new Date().getFullYear()
function scroll(){
 $('header').classList.toggle('pinned',scrollY>24)
 let section=$$('main section').filter(n=>n.getBoundingClientRect().top<innerHeight*.36).pop()
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)section=$('#contact')
 $$('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+section?.id))
}
window.addEventListener('scroll',scroll,{passive:true});scroll()
function mode(){ $('#mode').title=root.dataset.theme==='night'?'Switch to day':'Switch to night';$('#mode').setAttribute('aria-label',$('#mode').title)}
mode()
$('#mode').onclick=()=>{
 root.dataset.theme=root.dataset.theme==='night'?'day':'night';mode()
 try{localStorage.theme=root.dataset.theme}catch{}
}
function menu(state){$('nav').classList.toggle('open',state);$('#menu').setAttribute('aria-expanded',state)}
document.addEventListener('click',e=>menu(e.target.closest('#menu')&&!$('nav').classList.contains('open')))
const entries=projects.map(([name,desc,status,stack,a],i)=>[name,stack,'#work/'+(i+1),desc+' '+a+' '+status])
const index=projectOrder.map(i=>entries[i]).concat(pages)
function results(){
 let q=$('#search input').value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 let matches=q?index.filter(r=>q.split(/\s+/).every(w=>r.join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(w))):pages
 $('.results').innerHTML=matches.map(([name,info,href])=>'<a href="'+href+'">'+name+'<small>'+info+'</small></a>').join('')||'<p>No matches. Try “Python” or “experience”.</p>'
}
$('#find').onclick=()=>{$('#search input').value='';results();$('#search').showModal();$('#search input').focus()}
$('#search input').oninput=results
$('#search input').onkeydown=e=>{if(e.key==='Enter')$('.results a')?.click()}
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('dialog[open]'))$('#find').click()}
 if(e.key==='Escape')menu(false)
})

const copyEmail=$('#copy-email')
if(navigator.clipboard?.writeText){
 copyEmail.hidden=false
 let clearFeedback
 copyEmail.onclick=async()=>{
  const email=$('#email')
  const feedback=$('#copy-status')
  try{
   await navigator.clipboard.writeText(email.textContent)
   feedback.textContent='Email copied'
  }catch{
   const range=document.createRange()
   range.selectNodeContents(email)
   const selection=window.getSelection()
   selection.removeAllRanges()
   selection.addRange(range)
   feedback.textContent='Email selected. Copy it manually.'
  }
  clearTimeout(clearFeedback)
  clearFeedback=setTimeout(()=>{feedback.textContent=''},3000)
 }
}
