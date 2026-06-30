const app=document.getElementById("app");
dados.forEach(d=>{let c=document.createElement("div");c.className="comp";
c.innerHTML=`<div class=wrap><img src="${d.depois}"><div class=top><img src="${d.antes}"></div><input class=slider type=range min=0 max=100 value=50><div class=handle></div></div><div class=desc>${d.descricao}</div>`;
app.appendChild(c);let w=c.querySelector(".wrap"),t=c.querySelector(".top"),s=c.querySelector(".slider"),h=c.querySelector(".handle");
function u(){t.style.width=s.value+"%";h.style.left=s.value+"%";}u();s.oninput=u;});