const prompts = [
"What is one thing you need more of today?",
"What feeling have you been carrying, and what might it be asking for?",
"Where could you set a kind but clear boundary today?",
"What is one small thing you can do to care for yourself?",
"When did you feel most understood recently?",
"What assumption could you check before reacting?",
"What would a healthy response look like in the situation on your mind?",
"What are you giving yourself too little credit for?",
"What do you need to communicate more clearly?",
"Which part of today is within your control?"
];
const promptEl=document.getElementById("prompt"), reflection=document.getElementById("reflection"), status=document.getElementById("status");
let lastIndex=-1;
function showPrompt(){let next;do{next=Math.floor(Math.random()*prompts.length)}while(prompts.length>1&&next===lastIndex);lastIndex=next;promptEl.textContent=prompts[next];status.textContent=""}
document.getElementById("newPrompt").addEventListener("click",showPrompt);
document.getElementById("clear").addEventListener("click",()=>{reflection.value="";status.textContent="Reflection cleared."});
document.getElementById("copy").addEventListener("click",async()=>{const content=(promptEl.textContent+"\n\n"+reflection.value).trim();if(!reflection.value.trim()){status.textContent="Add a few thoughts first.";return}try{await navigator.clipboard.writeText(content);status.textContent="Copied. Your words are ready to paste."}catch{status.textContent="Copy is unavailable in this browser context. Select and copy your text."}});
showPrompt();