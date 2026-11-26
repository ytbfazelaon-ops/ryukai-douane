const form=document.querySelector("#form");const status=document.querySelector("#status");
form.addEventListener("submit",async e=>{
 e.preventDefault();status.textContent="Envoi de votre dossier…";
 const fd=new FormData(form);const d=Object.fromEntries(fd.entries());
 try{const r=await fetch("/submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});
 const result=await r.json();status.textContent=result.message||"Envoi terminé.";
 if(r.ok)form.reset();
 }catch{status.textContent="Le formulaire est visuellement prêt, mais l'envoi n'est pas encore configuré.";}
});
