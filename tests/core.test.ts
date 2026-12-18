
import test from "node:test";import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DEMO,analyze,metrics} from "../src/core.ts";
import {PAGINA} from "../src/pagina.ts";
import {grafico} from "../src/grafico.ts";
test("next entry after reference",()=>{const r=analyze(DEMO);assert.equal(r.next?.title.includes("Year-end"),true);assert.equal(r.next?.days_until,7);});
test("wraps to next year",()=>{const r=analyze({reference:"2026-12-18",entries:[{month:1,day:1,title:"x",category:"c"}]});assert.equal(r.upcoming[0].next_date,"2027-01-01");});
test("sorted and counts",()=>{const r=analyze(DEMO);const d=r.upcoming.map(e=>e.days_until);assert.deepEqual(d,[...d].sort((a,b)=>a-b));assert.equal(r.total,8);});
test("grafico deterministic",()=>assert.equal(grafico(metrics(analyze(DEMO))),grafico(metrics(analyze(DEMO)))));
test("i18n selector and equal keys",()=>{
 for(const s of ['data-l="en"','data-l="pt"','data-l="es"',"localStorage"]) assert.ok(PAGINA.includes(s),s);
 const m=PAGINA.match(/const I18N=(\{.*?\});\nlet lang/s);assert.ok(m);
 const d=JSON.parse(m[1]);assert.deepEqual(Object.keys(d).sort(),["en","es","pt"]);
 assert.deepEqual(Object.keys(d.en).sort(),Object.keys(d.pt).sort());
 assert.deepEqual(Object.keys(d.en).sort(),Object.keys(d.es).sort());});
test("readmes link each other",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
 const t=readFileSync(new URL("../"+f,import.meta.url),"utf8");
 for(const link of ["README.md","README.pt-BR.md","README.es.md","demo.gif"]) assert.ok(t.includes(link),f+link);}});
