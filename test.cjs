const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const nodes=Object.fromEntries(['stats','nav','view'].map(id=>[id,{innerHTML:''}]));
const listeners={},mem={};const ctx=vm.createContext({document:{getElementById:id=>nodes[id],addEventListener:(name,fn)=>listeners[name]=fn},localStorage:{getItem:key=>mem[key],setItem:(key,value)=>{mem[key]=value}},console});
vm.runInContext(fs.readFileSync('game.js','utf8'),ctx);
assert.match(nodes.view.innerHTML,/城市探索/);
assert.equal((nodes.view.innerHTML.match(/data-loc=/g)||[]).length,12);
const click=dataset=>listeners.click({target:{closest:()=>({dataset,disabled:false})}});
const state=()=>JSON.parse(mem['malaysia-life-pwa']);
click({loc:'1'});assert.match(nodes.view.innerHTML,/What is wrong with the machine/);
click({answer:'1'});assert.equal(state().right,0);assert.match(nodes.view.innerHTML,/再试一次/);
for(let i=0;i<3;i++){click({answer:'0'});click({next:''})}
assert.equal(state().money,215);assert.equal(state().skill,2);assert.equal(state().words.length,3);assert.equal(state().work,1);
click({back:''});click({loc:'1'});assert.match(nodes.view.innerHTML,/今天已经工作过/);
click({day:''});assert.equal(state().day,2);assert.equal(state().e,100);
click({tab:'2'});assert.match(nodes.view.innerHTML,/双语学习中心/);assert.match(nodes.view.innerHTML,/The camera is not working/);
click({tab:'1'});assert.match(nodes.view.innerHTML,/住宅/);assert.match(nodes.view.innerHTML,/交通工具/);
click({tab:'3'});assert.match(nodes.view.innerHTML,/存档管理/);
vm.runInContext(fs.readFileSync('sw.js','utf8'),vm.createContext({self:{addEventListener:()=>{}}}));
console.log('Smoke tests passed: 12 scenes, wrong/correct answers, work, day transition, language, assets, profile and service worker syntax.');