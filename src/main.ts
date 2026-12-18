
import {readFileSync,writeFileSync} from "node:fs";
import {DEMO,analyze,metrics} from "./core.ts";
import {grafico} from "./grafico.ts";
import {servidor,PORT} from "./servidor.ts";
const args=process.argv.slice(2).filter(x=>!x.startsWith("--lang"));
const cmd=args[0];
if(!cmd||cmd==="--help") console.log("usage: ara1597 demo|calendar <file.json>|grafico [path]|serve|--version");
else if(cmd==="--version") console.log("ara1597 1.0.0");
else if(cmd==="demo") console.log(JSON.stringify(analyze(DEMO),null,2));
else if(cmd==="calendar") console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1],"utf8"))),null,2));
else if(cmd==="grafico"){const s=grafico(metrics(analyze(DEMO))); if(args[1]) writeFileSync(args[1],s); else process.stdout.write(s);}
else if(cmd==="serve") servidor().listen(PORT,"127.0.0.1",()=>console.log("ARA 1597 http://127.0.0.1:"+PORT));
else {console.error("unknown command");process.exit(2);}
