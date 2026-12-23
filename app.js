const initial = [
 {role:"Product Design Intern",company:"Northstar Labs",date:"Oct 10, 2026",status:"Interview",next:"Prepare portfolio"},
 {role:"Software Engineering Intern",company:"Brightside Technologies",date:"Oct 08, 2026",status:"In review",next:"Await update"},
 {role:"Junior Data Analyst",company:"Goodwell Analytics",date:"Oct 06, 2026",status:"Submitted",next:"Follow up Oct 20"},
 {role:"Frontend Developer Intern",company:"Orbit Education",date:"Oct 03, 2026",status:"Submitted",next:"Await update"},
 {role:"UX Research Assistant",company:"Fieldstone Studio",date:"Sep 29, 2026",status:"Interview",next:"Confirm availability"},
 {role:"Marketing Assistant",company:"Kindred Market",date:"Sep 25, 2026",status:"In review",next:"Await update"}
];
let apps=[...initial], active="All";
const $=s=>document.querySelector(s);
function render(){
 const q=$("#search").value.toLowerCase();
 const shown=apps.filter(a=>(active==="All"||a.status===active)&&`${a.role} ${a.company}`.toLowerCase().includes(q));
 $("#rows").innerHTML=shown.map((a)=>`<tr><td><strong>${a.role}</strong><small>${a.company}</small></td><td>${a.date}</td><td><span class="status ${a.status==="Submitted"?"submitted":a.status==="In review"?"review":"interview"}">${a.status}</span></td><td class="next-step">${a.next}</td><td><button class="row-menu" data-cycle="${apps.indexOf(a)}" title="Advance status">···</button></td></tr>`).join("")||`<tr><td colspan="5" style="text-align:center;padding:30px;color:#929d94">No applications match this view.</td></tr>`;
 $("#total").textContent=String(apps.length).padStart(2,"0");
 $("#waiting").textContent=String(apps.filter(a=>a.status!=="Interview").length).padStart(2,"0");
 $("#interviews").textContent=String(apps.filter(a=>a.status==="Interview").length).padStart(2,"0");
 $("#allCount").textContent=apps.length;$("#shown").textContent=`Showing ${shown.length} of ${apps.length} applications`;
}
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function open(){ $("#modal").classList.add("open"); }
function close(){ $("#modal").classList.remove("open"); }
$("#addBtn").onclick=open;$("#close").onclick=close;$("#cancel").onclick=close;$("#modal").onclick=e=>{if(e.target.id==="modal")close()};
$("#search").oninput=render;
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{active=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render()});
$("#rows").onclick=e=>{const b=e.target.closest("[data-cycle]");if(!b)return;const a=apps[Number(b.dataset.cycle)];const order=["Submitted","In review","Interview"];a.status=order[(order.indexOf(a.status)+1)%order.length];a.next=a.status==="Interview"?"Prepare for interview":a.status==="In review"?"Await employer update":"Check application status";render();toast("Application status updated")};
$("#appForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const raw=d.get("date");const date=new Date(raw+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"});apps.unshift({role:d.get("role"),company:d.get("company"),date,status:d.get("status"),next:d.get("next")||"Add your next step"});active="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));e.target.reset();close();render();toast("Application added to your tracker")};
render();