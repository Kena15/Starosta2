var now=new Date();
var day=now.getFullYear()+"-"+(now.getMonth()+1)+"-"+now.getDate();
function ld(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var att=ld("st:att:"+day,{}),pref=ld("st:pref",{});
var dt=document.getElementById("dt");
dt.textContent=now.toLocaleDateString("ru-RU",{weekday:"long",day:"numeric",month:"long"});
function P(i){return pref[i]||(pref[i]={b:0,l:0,o:0})}
function sh(n){var a=n.split(" ");return a[0]+" "+a[1]}
function T(id,v){document.getElementById(id).textContent=v}
function render(){
var h="",p=0,b=0,l=0,bo=0,lo=0,po=0;
NAMES.forEach(function(n,i){
var q=P(i),here=!!att[i];
if(here){p++;if(q.o)po++;if(q.b){b++;if(q.o)bo++}if(q.l){l++;if(q.o)lo++}}
h+='<div class="r'+(here?' here':'')+'"><button class="p" data-t="p" data-i="'+i+'">'+(here?'✓':'')+'</button><div class="n">'+sh(n)+'</div>'
+'<button class="c'+(q.b?' on':'')+'" data-t="b" data-i="'+i+'">З</button>'
+'<button class="c'+(q.l?' on':'')+'" data-t="l" data-i="'+i+'">О</button>'
+'<button class="c ov'+(q.o?' on':'')+'" data-t="o" data-i="'+i+'">ОВЗ</button></div>';
});
document.getElementById("list").innerHTML=h;
T("sp",p);T("so",NAMES.length-p);T("sb",b);T("sl",l);
T("sa",po?"из них ОВЗ: "+po:"");T("sbo",bo?"из них ОВЗ: "+bo:"");T("slo",lo?"из них ОВЗ: "+lo:"");
}
document.getElementById("list").addEventListener("click",function(e){
var t=e.target.closest("button");if(!t)return;
var i=t.getAttribute("data-i"),k=t.getAttribute("data-t");
if(k==="p"){att[i]=att[i]?0:1;sv("st:att:"+day,att)}
else{var q=P(i);q[k]=q[k]?0:1;sv("st:pref",pref)}
render();
});
document.getElementById("all").onclick=function(){NAMES.forEach(function(_,i){att[i]=1});sv("st:att:"+day,att);render()};
document.getElementById("clr").onclick=function(){att={};sv("st:att:"+day,att);render()};
document.getElementById("rep").onclick=function(){
var ta=document.getElementById("rt");
if(!ta.hidden){ta.hidden=true;return}
var p=0,a=[],B=[],L=[];
NAMES.forEach(function(n,i){var q=P(i);
if(att[i]){p++;var s=sh(n)+(q.o?" (ОВЗ)":"");if(q.b)B.push(s);if(q.l)L.push(s)}else a.push(sh(n))});
ta.value="Заявка на "+dt.textContent+"\nПрисутствует: "+p+" из "+NAMES.length+"\n\nЗавтраки: "+B.length+"\n"+B.join("\n")+"\n\nОбеды: "+L.length+"\n"+L.join("\n")+"\n\nОтсутствуют: "+a.length+"\n"+a.join("\n");
ta.hidden=false;ta.focus();ta.select();
};
render();
