const grid=document.getElementById('grid');
function render(list){
grid.innerHTML='';
list.forEach(b=>{
grid.innerHTML+=`
<div class="card">
<img src="${b.img}">
<div class="info">
<b>${b.name}</b><br>
${b.price} ₽
</div>
</div>`
})
}
render(BOUQUETS);

document.getElementById('sort').onchange=e=>{
let arr=[...BOUQUETS];
if(e.target.value==='price') arr.sort((a,b)=>a.price-b.price);
if(e.target.value==='popular') arr.sort((a,b)=>b.popular-a.popular);
render(arr);
}

function sendOrder(){
alert("Тут будет отправка менеджеру в Telegram");
}
