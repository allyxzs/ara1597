
import {createServer} from "node:http";
import {DEMO,analyze} from "./core.ts";
import {PAGINA} from "./pagina.ts";
export const PORT=15970;
export function servidor(){return createServer(async(req,res)=>{
 const send=(code:number,body:string,ct="application/json")=>{res.writeHead(code,{"Content-Type":ct});res.end(body);};
 if(req.url==="/") return send(200,PAGINA,"text/html; charset=utf-8");
 if(req.url==="/api/health") return send(200,JSON.stringify({ok:true,agente:"ara1597",porta:PORT}));
 if(req.url==="/api/demo") return send(200,JSON.stringify(analyze(DEMO)));
 if(req.url==="/api/calendar"&&req.method==="POST"){let b="";for await(const c of req)b+=c;return send(200,JSON.stringify(analyze(JSON.parse(b||"{}"))));}
 return send(404,JSON.stringify({error:"not found"}));});}
