const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.post("/submit", async (req,res)=>{
  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if(!webhook) return res.status(503).json({message:"Les candidatures ne sont pas encore configurées."});
  const d=req.body||{};
  const required=["discord","roblox","character","village","history","objectives","experience"];
  if(required.some(k=>!String(d[k]||"").trim())) return res.status(400).json({message:"Merci de remplir les champs obligatoires."});
  const embed={
    title:"📋 Nouvelle candidature — Douane",
    color:0xC6A15B,
    fields:[
      {name:"Discord",value:String(d.discord).slice(0,1000),inline:true},
      {name:"Roblox",value:String(d.roblox).slice(0,1000),inline:true},
      {name:"Village",value:String(d.village).slice(0,1000),inline:true},
      {name:"Personnage",value:String(d.character).slice(0,1000),inline:true},
      {name:"Origine / histoire",value:String(d.history).slice(0,1000)},
      {name:"Objectifs",value:String(d.objectives).slice(0,1000)},
      {name:"Expérience RP",value:String(d.experience).slice(0,1000)}
    ],
    footer:{text:"Ryukai RP • Formulaire Douane"}
  };
  try{
    const r=await fetch(webhook,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({embeds:[embed]})});
    if(!r.ok) throw new Error("Webhook error");
    res.json({message:"Candidature envoyée !"});
  }catch(e){res.status(500).json({message:"Envoi impossible pour le moment."});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log("Ryukai Douane running on "+port));
