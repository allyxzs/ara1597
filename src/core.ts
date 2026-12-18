
export interface Entry { month:number; day:number; title:string; category:string }
export interface Input { reference:string; entries:Entry[] }
export const DEMO: Input = { reference:"2026-12-18", entries:[
 {month:12,day:25,title:"Year-end civic pause (example)",category:"civic"},
 {month:1,day:1,title:"New year - review annual deadlines",category:"planning"},
 {month:3,day:15,title:"Consumer rights awareness (example)",category:"consumer"},
 {month:5,day:1,title:"Workers day observance (example)",category:"work"},
 {month:9,day:7,title:"Independence day observance (example)",category:"civic"},
 {month:10,day:5,title:"Constitution day observance (example)",category:"rights"},
 {month:11,day:20,title:"Equality awareness day (example)",category:"rights"},
 {month:12,day:10,title:"Human rights day",category:"rights"}]};
const DAY=86400000;
export function analyze(input:Input){
 const ref=new Date(input.reference+"T00:00:00Z");
 const upcoming=input.entries.map(e=>{
   let next=new Date(Date.UTC(ref.getUTCFullYear(),e.month-1,e.day));
   if(next.getTime()<ref.getTime()) next=new Date(Date.UTC(ref.getUTCFullYear()+1,e.month-1,e.day));
   return {...e,next_date:next.toISOString().slice(0,10),days_until:Math.round((next.getTime()-ref.getTime())/DAY)};
 }).sort((x,y)=>x.days_until-y.days_until||x.title.localeCompare(y.title));
 const by_category:Record<string,number>={};
 for(const e of upcoming) by_category[e.category]=(by_category[e.category]||0)+1;
 return {total:upcoming.length,reference:input.reference,upcoming,
   within_30_days:upcoming.filter(e=>e.days_until<=30).length,
   next:upcoming[0]||null,by_category:Object.fromEntries(Object.entries(by_category).sort()),
   note:"Example dates only; official calendars and deadlines vary by jurisdiction."};
}
export function metrics(r:ReturnType<typeof analyze>):[string,number][]{
 return [["entries",r.total],["within 30 days",r.within_30_days],["categories",Object.keys(r.by_category).length]];}
