// Loader
window.addEventListener('load',()=>{
  document.getElementById('loader').style.display='none';
});

// Tabs
const tabs=document.querySelectorAll('.tab');
const panels=document.querySelectorAll('.panel');
tabs.forEach(tab=>tab.addEventListener('click',()=>{
  tabs.forEach(t=>t.classList.remove('active'));
  tab.classList.add('active');
  const target=tab.getAttribute('data-tab');
  panels.forEach(p=>p.classList.remove('active'));
  document.querySelector(`.panel.${target}`).classList.add('active');
}));

// EMI
function calculateEMI(P,R,N){return (P*R*Math.pow(1+R,N))/(Math.pow(1+R,N)-1);}
document.getElementById('emiBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('loanPrincipal').value);
  const R=parseFloat(document.getElementById('loanRate').value)/12/100;
  const N=parseFloat(document.getElementById('loanTenure').value)*12;
  if(!P||!R||!N){document.getElementById('emiResult').innerText="Fill all fields";return;}
  const EMI=calculateEMI(P,R,N);
  document.getElementById('emiResult').innerHTML=`Monthly EMI: ₹${EMI.toFixed(2)}<br>Total: ₹${(EMI*N).toFixed(2)}<br>Interest: ₹${((EMI*N)-P).toFixed(2)}`;
});

// Investment
document.getElementById('investBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('investPrincipal').value);
  const r=parseFloat(document.getElementById('investRate').value)/100;
  const t=parseFloat(document.getElementById('investTime').value);
  const n=parseFloat(document.getElementById('investFreq').value);
  if(!P||!r||!t||!n){document.getElementById('investResult').innerText="Fill all fields";return;}
  const FV=P*Math.pow((1+r/n), n*t);
  document.getElementById('investResult').innerHTML=`Future Value: ₹${FV.toFixed(2)}<br>Gain: ₹${(FV-P).toFixed(2)}`;
});

// SIP
document.getElementById('sipBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('sipAmount').value);
  const r=parseFloat(document.getElementById('sipRate').value)/100/12;
  const t=parseFloat(document.getElementById('sipTime').value)*12;
  if(!P||!r||!t){document.getElementById('sipResult').innerText="Fill all fields";return;}
  const FV=P*((Math.pow(1+r,t)-1)/r)*(1+r);
  document.getElementById('sipResult').innerHTML=`SIP Value: ₹${FV.toFixed(2)}`;
});

// FD
document.getElementById('fdBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('fdPrincipal').value);
  const r=parseFloat(document.getElementById('fdRate').value)/100;
  const t=parseFloat(document.getElementById('fdTime').value);
  if(!P||!r||!t){document.getElementById('fdResult').innerText="Fill all fields";return;}
  const FV=P*Math.pow(1+r,t);
  document.getElementById('fdResult').innerHTML=`FD Maturity: ₹${FV.toFixed(2)}<br>Gain: ₹${(FV-P).toFixed(2)}`;
});

// RD
document.getElementById('rdBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('rdAmount').value);
  const r=parseFloat(document.getElementById('rdRate').value)/100/12;
  const t=parseFloat(document.getElementById('rdTime').value)*12;
  if(!P||!r||!t){document.getElementById('rdResult').innerText="Fill all fields";return;}
  const FV=P*(((Math.pow(1+r,t)-1)/r)*(1+r));
  document.getElementById('rdResult').innerHTML=`RD Maturity: ₹${FV.toFixed(2)}`;
});

// Gold
document.getElementById('goldBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('goldAmount').value);
  const r=parseFloat(document.getElementById('goldRate').value)/100;
  const t=parseFloat(document.getElementById('goldTime').value);
  if(!P||!r||!t){document.getElementById('goldResult').innerText="Fill all fields";return;}
  const FV=P*Math.pow(1+r,t);
  document.getElementById('goldResult').innerHTML=`Gold Value: ₹${FV.toFixed(2)}<br>Gain: ₹${(FV-P).toFixed(2)}`;
});

// Extra Loan
document.getElementById('extraBtn').addEventListener('click',()=>{
  const P=parseFloat(document.getElementById('extraPrincipal').value);
  const r=parseFloat(document.getElementById('extraRate').value)/12/100;
  const t=parseFloat(document.getElementById('extraTime').value)*12;
  if(!P||!r||!t){document.getElementById('extraResult').innerText="Fill all fields";return;}
  const EMI=(P*r*Math.pow(1+r,t))/(Math.pow(1+r,t)-1);
  document.getElementById('extraResult').innerHTML=`Monthly EMI: ₹${EMI.toFixed(2)}<br>Total: ₹${(EMI*t).toFixed(2)}`;
});