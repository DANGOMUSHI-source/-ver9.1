let compare = [];

function render(list){

const p = document.getElementById('products');

p.innerHTML = '';

list.forEach(m=>{

p.innerHTML += `

<div class="card">

<h3>${m.maker}</h3>

<h2>${m.model}</h2>

<div class="tags">
<span>${m.type}</span>
<span>洗濯 ${m.wash}</span>
<span>乾燥 ${m.dry}</span>
</div>

<div class="specBox">

<div class="specRow">
<span>乾燥方式</span>
<span>${m.dryingType}</span>
</div>

<div class="specRow">
<span>自動投入</span>
<span>${m.autoDose}</span>
</div>

<div class="specRow">
<span>スマホ連携</span>
<span>${m.app}</span>
</div>

<div class="specRow">
<span>寸法</span>
<span>${m.width}×${m.depth}×${m.height}</span>
</div>

</div>

<div class="recommendBox">

<b>おすすめ</b><br>

${m.recommend}

</div>

<div class="featureBox">

${m.feature}

</div>

<div class="price">
¥${m.price.toLocaleString()}
</div>


<a
href="${m.url}"
target="_blank"
class="officialBtn">

メーカー公式サイト

</a>
<a
href="https://www.google.com/search?q=${encodeURIComponent(m.model + ' 取扱説明書')}"
target="_blank"
class="officialBtn">

取扱説明書

</a>


</button>
<button class="addBtn"
onclick="addCompare('${m.model}')">

${compare.includes(m.model)
? '❌ 比較解除'
: '➕ 比較に追加'}

</button>

</div>

`;

});

}

function addCompare(model){

const index = compare.indexOf(model);

if(index === -1){

if(compare.length < 4){
compare.push(model);
}

}else{

compare.splice(index,1);

}

document.getElementById(
'compareCount'
).innerText =
compare.length + '台比較中';

render(
machines
);

}

function filterType(type){

if(type === 'all'){
render(machines);
return;
}

render(
machines.filter(
x => x.type === type
)
);

}

document
.getElementById('search')
.addEventListener('input',e=>{

const q =
e.target.value.toLowerCase();
if(q === ''){

render(machines);

document.getElementById(
'glossarySearchResult'
).innerHTML = '';

return;

}

const machineResult =
machines.filter(m=>{

const text = [

m.maker,
m.model,
m.feature,
m.recommend,

...(m.keywords || [])

]

.join(' ')
.toLowerCase();

return text.includes(q);

});

render(machineResult);

const glossaryResult =
glossary.filter(g=>

g.title.toLowerCase().includes(q) ||
g.text.toLowerCase().includes(q)

);

let html = '';

glossaryResult.forEach(g=>{

html += `
<div class="card">
<h3>${g.title}</h3>
<p>${g.text}</p>
</div>
`;

});

document.getElementById(
'glossarySearchResult'
).innerHTML = html;

});

function showCompare(){

const items =
machines.filter(
x=>compare.includes(x.model)
);

const compareItems = [

["メーカー","maker"],
["型番","model"],

["参考価格","price"],

["洗濯容量","wash"],
["乾燥容量","dry"],

["幅","width"],
["奥行","depth"],
["高さ","height"],

["重量","weight"],

["標準使用水量","water"],

["運転音 (洗い/脱水/乾燥)","noise"],

["乾燥方式","dryingType"],

["自動投入","autoDose"],

["スマホ連携","app"],

["主な機能","feature"],

["おすすめ","recommend"]

];

let h =
'<table><tr><th>項目</th>';

items.forEach(i=>{

h += `
<th>
${i.model}
<br>
<button onclick="removeCompare('${i.model}')">
❌
</button>
</th>
`;

});

h += '</tr>';

compareItems.forEach(row=>{

h += `<tr><td>${row[0]}</td>`;

items.forEach(i=>{

h += `<td>${i[row[1]]}</td>`;

});

h += '</tr>';

});

h += '</table>';

document.getElementById(
'compareTable'
).innerHTML = h;



}

function closeCompare(){

document.getElementById(
'modal'
).classList.add('hidden');

}

render(machines);
function quickFilter(type){

if(type === 'single'){

render(
machines.filter(
m => Number(m.wash.replace('kg','')) <= 8
)
);

}

if(type === 'couple'){

render(
machines.filter(
m => Number(m.wash.replace('kg','')) >= 8
)
);

}

if(type === 'family'){

render(
machines.filter(
m => Number(m.wash.replace('kg','')) >= 10
)
);

}

if(type === 'worker'){

render(
machines.filter(
m =>
m.recommend.includes('共働き')
)
);

}

if(type === 'dry'){

render(
machines.filter(
m =>
m.dryingType.includes('ヒート')
)
);

}

if(type === 'price'){

const sorted =
[...machines].sort(
(a,b)=>a.price-b.price
);

render(sorted);

}

}
function showPage(page){
document.getElementById(
'glossarySearchResult'
).innerHTML = '';

document.getElementById(
'search'
).value = '';

document.getElementById('products')
.style.display='none';

document.getElementById('comparePage')
.classList.add('hidden');

document.getElementById('aiPage')
.classList.add('hidden');

document.getElementById('glossaryPage')
.classList.add('hidden');

document.getElementById('installPage')
.classList.add('hidden');

if(page==='product'){

document.getElementById('products')
.style.display='block';

}

if(page==='compare'){

showCompare();

document.getElementById('comparePage')
.classList.remove('hidden');

}

if(page==='ai'){

document.getElementById('aiPage')
.classList.remove('hidden');

}

if(page==='glossary'){

document.getElementById('glossaryPage')
.classList.remove('hidden');

}

if(page==='install'){

document.getElementById('installPage')
.classList.remove('hidden');

}

}
function filterMaker(maker){

if(maker === 'all'){

render(machines);
return;

}

render(

machines.filter(
m => m.maker === maker
)

);

}
function checkInstall(){

const width =
Number(document.getElementById('panWidth').value);

const depth =
Number(document.getElementById('panDepth').value);

const tap =
Number(document.getElementById('tapHeight').value);

let result = "";

if(compare.length === 0){

result = `
<div class="card">
<h3>⚠ 搬入診断を行う機種を選択してください</h3>
<p>商品画面で「比較に追加」を押した機種が診断対象になります。</p>
</div>
`;

document.getElementById("installResult").innerHTML = result;
return;

}

const items =
machines.filter(m=>compare.includes(m.model));

items.forEach(m=>{

const needWidth =
Number(m.width) + 100;

const needDepth =
Number(m.depth) + 100;

let ok = true;
let msg = "";

if(width < needWidth){

ok = false;

msg += `❌ 幅不足（必要 ${needWidth}mm以上）<br>`;

}else{

msg += `✅ 幅OK<br>`;

}

if(depth < needDepth){

ok = false;

msg += `❌ 奥行不足（必要 ${needDepth}mm以上）<br>`;

}else{

msg += `✅ 奥行OK<br>`;

}

if(tap < 1200){

ok = false;

msg += `⚠ 蛇口高さ不足（1200mm以上推奨）<br>`;

}else{

msg += `✅ 蛇口高さOK<br>`;

}

result += `
<div class="card">

<h3>${m.model}</h3>

<p>

本体サイズ<br>

幅：${m.width}mm<br>

奥行：${m.depth}mm<br>

高さ：${m.height}mm

</p>

<p>

必要搬入寸法<br>

幅：${needWidth}mm以上<br>

奥行：${needDepth}mm以上

</p>

<hr>

${msg}

<br>

<b style="font-size:18px;">

${ok
? "✅ 搬入可能"
: "⚠ 搬入要確認"}

</b>

</div>

`;

});

document.getElementById("installResult").innerHTML =
result;

}

function askAI(){

const question =
document.getElementById(
'aiQuestion'
).value;

let answer = '';

if(question.includes('共働き')){

answer =
'乾燥性能を重視するならPanasonic LXシリーズがおすすめです。';

}

else if(question.includes('一人暮らし')){

answer =
'7〜8kgクラスの洗濯機がおすすめです。';

}

else if(question.includes('価格')){

answer =
'価格重視ならシャープやAQUAがおすすめです。';

}

else{

answer =
'もう少し詳しく条件を教えてください。';
}

document.getElementById(
'aiAnswer'
).innerHTML = answer;

}
function removeCompare(model){

compare =
compare.filter(
x => x !== model
);

document.getElementById(
'compareCount'
).innerText =
compare.length + '台比較中';

showCompare();

render(machines);

}

function advancedFilter(){

let result = machines;

const makers =
[...document.querySelectorAll('.makerCheck:checked')]
.map(x=>x.value);

const types =
[...document.querySelectorAll('.typeCheck:checked')]
.map(x=>x.value);

const capacities =
[...document.querySelectorAll('.capacityCheck:checked')]
.map(x=>x.value);

const autoDose =
[...document.querySelectorAll('.autoDoseCheck:checked')]
.map(x=>x.value);

if(makers.length){

result =
result.filter(
m => makers.includes(m.maker)
);

}

if(types.length){

result =
result.filter(
m => types.includes(m.type)
);

}

if(capacities.length){

result =
result.filter(
m =>
capacities.includes(m.wash)
);

}

if(autoDose.length){

result =
result.filter(
m =>
autoDose.includes(m.autoDose)
);

}

render(result);

}


function renderGlossary(){

let html = '';

glossary.forEach(g => {

html += `
<div class="card">

<h3>${g.title}</h3>

<p>${g.text}</p>

</div>
`;

});

document.getElementById(
'glossaryList'
).innerHTML = html;

}
renderGlossary();

function filterCapacity(capacity){

render(

machines.filter(m =>

parseFloat(m.wash) >= capacity

)

);

}