(()=>{var p=axios.create({baseURL:"https://horas.elytech.com.br/",timeout:5e3});async function g(e,t){return(await p.get(`getPontos/${e}/${t}`)).data}var T=`<svg class="animate-spin h-5 w-5 mr-2 inline-block text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                                    </svg>`,v=e=>Toastify({text:e,className:"rounded-md text-sm py-2 px-2",duration:3e3,gravity:"top",position:"center",backgroundColor:"#22c55e"}).showToast(),u=e=>Toastify({text:e,className:"rounded-md text-sm py-2 px-2",duration:3e3,gravity:"top",position:"center",backgroundColor:"#8b2c2c"}).showToast(),x=e=>Toastify({text:e,className:"rounded-md text-sm py-2 px-2",duration:3e3,gravity:"top",position:"center",backgroundColor:"#f48d2c"}).showToast(),m=document.getElementById("divPontos");function f(){let e=`
          <div class="animate-pulse">
            <div class="h-8 text-center rounded-t bg-stone-500/15 border border-white/5 dark:text-stone-300"></div>
            <div class="h-8 flex justify-between items-center px-1 py-1 mb-1 border-b border-l border-r rounded-b border-white/5 bg-zinc-900">
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
            </div>
          </div>
          <div class="animate-pulse">
            <div class="h-8 text-center rounded-t bg-stone-500/15 border border-white/5 dark:text-stone-300"></div>
            <div class="h-8 flex justify-between items-center px-1 py-1 mb-1 border-b border-l border-r rounded-b border-white/5 bg-zinc-900">
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
            </div>
          </div>
          <div class="animate-pulse">
            <div class="h-8 text-center rounded-t bg-stone-500/15 border border-white/5 dark:text-stone-300"></div>
            <div class="h-8 flex justify-between items-center px-1 py-1 mb-1 border-b border-l border-r rounded-b border-white/5 bg-zinc-900">
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
            </div>
          </div>
          <div class="animate-pulse">
            <div class="h-8 text-center rounded-t bg-stone-500/15 border border-white/5 dark:text-stone-300"></div>
            <div class="h-8 flex justify-between items-center px-1 py-1 mb-1 border-b border-l border-r rounded-b border-white/5 bg-zinc-900">
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
                <div class="text-md mx-2"></div>
            </div>
          </div>
        </div>
      `;m.innerHTML=e}function I(e){if(!e||e.length===0)return{minutes:0,incomplete:!1};let t=e.slice().sort(),o=0;for(let r=0;r+1<t.length;r+=2){let[a,c]=t[r].split(":").map(Number),[i,d]=t[r+1].split(":").map(Number),n=a*60+c,l=i*60+d;!isNaN(n)&&!isNaN(l)&&l>=n&&(o+=l-n)}let s=t.length%2===1;return{minutes:o,incomplete:s,isLess8h:o<480,isPlus8h:o>590,isOk:o>=480&&o<=590}}function N(e){let t=Math.floor(e/60),o=e%60;return String(t).padStart(2,"0")+":"+String(o).padStart(2,"0")}function h(e){if(!e||e.length===0){m.innerHTML="";return}let t={};e.forEach(s=>{t[s.date]||(t[s.date]=[]),t[s.date].push(s.time)});let o="";Object.keys(t).sort((s,r)=>{let[a,c,i]=s.split("/").map(Number),[d,n,l]=r.split("/").map(Number);return new Date(l,n-1,d)-new Date(i,c-1,a)}).forEach(s=>{let[r,a,c]=s.split("/").map(Number),i=t[s]||[],{minutes:d,incomplete:n,isLess8h:l,isPlus8h:w,isOk:S}=I(i),B=N(d);o+="<div>",o+=`<div class="text-center text-base h-8 font-bold tracking-wider rounded-t dark:bg-stone-900 bg-stone-500/15 border-b border-b-black/85 
							dark:border-b-white/65 dark:text-stone-300 text-black suse flex justify-between items-center px-2">
							${s} - ${new Date(c,a-1,r).toLocaleDateString("pt-BR",{weekday:"short"})}
								<span 
									data-less8h=${l} 
									data-plus8h=${w} 
									data-ok=${S} 
									class=" data-[less8h='true']:dark:text-amber-400 data-[less8h='true']:text-amber-700 data-[plus8h='true']:dark:text-pink-400 data-[plus8h='true']:text-pink-600"
								>
									\u{1F55B} ${B}${w?"!":""}
								</span>
							</div>`,o+='<div class="flex justify-between px-1 py-1 mb-1 rounded-b dark:bg-blue-900/75 bg-blue-500">',t[s].sort().forEach(E=>{o+=`<div class="text-md mx-2">
									 	<a href="#" class="link-delete hover:text-blue-400 dark:text-white suse text-lg transition" data-record="${s}&${E}");">
									 		\u2022${E}
									 	</a>
									 </div>`}),o+="</div>",o+="</div>"}),m.innerHTML=o}async function b(e,t){let o=`pontos_${e}_${t}`,s=localStorage.getItem(o);if(s)try{let r=JSON.parse(s);h(r)}catch(r){console.error("Erro ao processar dados do cache:",r),f()}else f();try{let a=(await g(e,t)).pontos||[];h(a),localStorage.setItem(o,JSON.stringify(a))}catch(r){u("Erro de comunica\xE7\xE3o."),console.error("Erro ao buscar registros:",r),s||(m.innerHTML="")}}function D(e){let[t,o]=e.split("&"),s=localStorage.getItem("000_name"),r=localStorage.getItem("000_digits");if(!s||!r){x("Preencha todos os campos corretamente.");return}p.delete(`delete/${s}/${r}/record?date=${t}&time=${o}`).then(a=>{a.status===200?(v("Registro exclu\xEDdo com sucesso!"),b(s,r)):u("Erro ao excluir o registro.")}).catch(a=>{u("Erro de comunica\xE7\xE3o."),console.error("Erro ao excluir registro:",a)})}function L(e){let t=document.getElementById("delete-modal-overlay");t&&t.remove();let[o,s]=(e||"").split("&"),r=document.createElement("div"),a=document.createElement("div"),c=document.createElement("div"),i=document.createElement("div"),d=document.createElement("button"),n=document.createElement("button");r.id="delete-modal-overlay",r.className="fixed inset-0 flex items-center justify-center bg-black/40 z-9999 backdrop-blur-sm",a.className="dark:bg-zinc-900/35 dark:text-white bg-white/65 border border-black/10 backdrop-blur-md rounded-md p-4 shadow-lg text-center w-11/12 max-w-sm",c.className="mb-4",c.textContent=`Deseja realmente excluir o registro de ${o} \xE0s ${s}?`,i.className="flex gap-2 justify-center",d.textContent="Cancelar",d.className="dark:text-white border rounded px-3 py-1 hover:bg-gray-300 dark:hover:bg-gray-700 cursor-pointer",d.addEventListener("click",()=>r.remove()),n.textContent="Excluir",n.className="bg-[#ef4444] hover:bg-red-700 px-3 py-1 rounded cursor-pointer",n.addEventListener("click",()=>{r.remove(),D(e)}),i.appendChild(d),i.appendChild(n),a.appendChild(c),a.appendChild(i),r.appendChild(a),r.addEventListener("click",l=>{l.target===r&&r.remove()}),document.body.appendChild(r)}function M(){let e=document.getElementById("name").value.trim().toLowerCase(),t=document.getElementById("digits").value.trim();return{name:e,digits:t}}var y=localStorage.getItem("000_name"),k=localStorage.getItem("000_digits");y&&k?(document.getElementById("name").value=y,document.getElementById("digits").value=k,b(y,k)):form.addEventListener("focusout",e=>{let{name:t,digits:o}=M();t&&o&&(g(t,o),b(t,o))});document.getElementById("date").value=new Date().toLocaleDateString("pt-BR",{year:"numeric",month:"2-digit",day:"2-digit"}).split("/").reverse().join("-");document.getElementById("time").value=new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit",hour12:!1});var $=document.querySelector('input[name="date"]'),C=new Datepicker($,{autoHide:!0,language:"pt",format:"dd/mm/yyyy"});C.setDate(new Date);document.getElementById("registerBtn").addEventListener("click",async()=>{let e=document.getElementById("registerBtn"),t=document.getElementById("name").value.trim().toLowerCase(),o=document.getElementById("digits").value.trim(),s=document.getElementById("date").value,r=document.getElementById("time").value;if(!t||!o||o.length!==3||isNaN(o)){x("Preencha todos os campos corretamente.");return}e.innerHTML=T,e.disabled=!0,e.setAttribute("data-isLoading","true");try{let a=await p.post("register",{PK:t,SK:o.toString(),name:t,cpf3Digits:o,date:s,time:r});a.status===200||a.status===201?(v("Registro realizado com sucesso!"),b(t,o)):u("Erro ao registrar. Tente novamente.")}catch(a){u("Erro de comunica\xE7\xE3o."),console.error("Erro ao buscar registros:",a)}finally{e.innerHTML="Registrar",e.disabled=!1,e.setAttribute("data-isLoading","false"),localStorage.setItem("000_name",t),localStorage.setItem("000_digits",o)}});m.addEventListener("click",e=>{let t=e.target.closest(".link-delete");t&&(e.preventDefault(),L(t.dataset.record))});})();
//# sourceMappingURL=bundle.js.map
