/* ══════════════════════════════════════════
   CARDS DATA
══════════════════════════════════════════ */
const CARDS = {
    rock: [
      {name:"Dragão Branco de Olhos Azuis",emoji:"🐉",atk:3000,def:2500},
      {name:"Mago Negro",emoji:"🧙",atk:2500,def:2100},
      {name:"Exodia",emoji:"👁️",atk:1000,def:1000}
    ],
    paper: [
      {name:"Pote da Ganância",emoji:"🏺"},
      {name:"Buraco Negro",emoji:"🌑"},
      {name:"Fusão",emoji:"🧪"}
    ],
    scissors: [
      {name:"Cilindro Mágico",emoji:"🎩"},
      {name:"Espelho da Força",emoji:"🛡️"},
      {name:"Torrencial Tributo",emoji:"🌊"}
    ]
  };
  const TYPE_LABEL = {rock:"MONSTRO",paper:"MAGIA",scissors:"ARMADILHA"};
  const TYPE_SYMBOL = {rock:"✊ Pedra",paper:"📄 Papel",scissors:"✂️ Tesoura"};
  const ALL_TYPES = ["rock","paper","scissors"];
  
  /* ══════════════════════════════════════════
     GAME STATE
  ══════════════════════════════════════════ */
  let state = {
    p1:{wins:0,losses:0,draws:0,selected:null,type:null},
    p2:{wins:0,losses:0,draws:0,selected:null,type:null},
    history:[],round:1,busy:false
  };
  
  /* ══════════════════════════════════════════
     AUDIO ENGINE
  ══════════════════════════════════════════ */
  const Audio = {
    ctx:null,
    init(){try{this.ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}},
    tone(freq,dur,type='sine',vol=.25){
      if(!this.ctx)return;
      const o=this.ctx.createOscillator(),g=this.ctx.createGain();
      o.connect(g);g.connect(this.ctx.destination);
      o.frequency.value=freq;o.type=type;
      g.gain.setValueAtTime(vol,this.ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+dur);
      o.start();o.stop(this.ctx.currentTime+dur);
    },
    select(){this.tone(880,.1,'square',.15)},
    battle(){
      this.tone(200,.3,'sawtooth',.3);
      setTimeout(()=>this.tone(150,.2,'sawtooth',.25),120);
      setTimeout(()=>this.tone(100,.4,'sawtooth',.2),260);
    },
    victory(){
      [523,659,784,1047].forEach((f,i)=>setTimeout(()=>this.tone(f,.2,'sine',.2),i*130));
    },
    defeat(){
      [440,370,294,220].forEach((f,i)=>setTimeout(()=>this.tone(f,.3,'sine',.2),i*150));
    },
    draw(){this.tone(440,.4,'triangle',.2);setTimeout(()=>this.tone(330,.4,'triangle',.2),200)}
  };
  
  /* ══════════════════════════════════════════
     PARTICLES
  ══════════════════════════════════════════ */
  function spawnParticles(){
    const c=['#ffd700','#ff0040','#00d4ff','#b026ff','#00ff88'];
    const p=document.getElementById('particles');
    for(let i=0;i<60;i++){
      const el=document.createElement('div');
      el.className='particle';
      const sz=2+Math.random()*4;
      const col=c[Math.floor(Math.random()*c.length)];
      el.style.cssText=`
        width:${sz}px;height:${sz}px;background:${col};
        left:${Math.random()*100}%;
        box-shadow:0 0 6px ${col};
        animation-duration:${5+Math.random()*12}s;
        animation-delay:${Math.random()*10}s;
      `;
      p.appendChild(el);
    }
  }
  
  /* ══════════════════════════════════════════
     SELECT CARD
  ══════════════════════════════════════════ */
  function selectCard(type,el){
    if(state.busy)return;
    document.querySelectorAll('#p1Cards .game-card').forEach(c=>c.classList.remove('selected'));
    el.classList.add('selected');
    state.p1.type=type;
    const list=CARDS[type];
    state.p1.selected=list[Math.floor(Math.random()*list.length)];
    document.getElementById('duelBtn').disabled=false;
    Audio.select();
  }
  
  /* ══════════════════════════════════════════
     BATTLE
  ══════════════════════════════════════════ */
  function battle(){
    if(!state.p1.selected||state.busy)return;
    state.busy=true;
    document.getElementById('duelBtn').disabled=true;
  
    // hide P1 cards, show selected
    document.getElementById('p1Cards').style.display='none';
    const p1r=document.getElementById('p1Result');
    p1r.style.display='block';
    p1r.innerHTML=makeResultCard(state.p1.selected,state.p1.type,'p1');
  
    // reset P2
    const p2r=document.getElementById('p2Result');
    p2r.innerHTML=`<div class="idle-placeholder"><p>Calculando jogada...</p></div>`;
  
    Audio.battle();
  
    // AI picks after delay
    setTimeout(()=>{
      const aiType=ALL_TYPES[Math.floor(Math.random()*3)];
      const aiList=CARDS[aiType];
      state.p2.selected=aiList[Math.floor(Math.random()*aiList.length)];
      state.p2.type=aiType;
  
      p2r.innerHTML=makeResultCard(state.p2.selected,aiType,'p2');
  
      setTimeout(()=>resolveRound(),600);
    },1200);
  }
  
  function makeResultCard(card,type,who){
    const color=who==='p1'?'var(--blue)':'var(--red)';
    return `<div class="result-card" style="border-color:${color};max-width:220px;margin:0 auto">
      <span class="big-emoji">${card.emoji}</span>
      <div class="rc-name">${card.name}</div>
      <div class="rc-type">${TYPE_LABEL[type]} · ${TYPE_SYMBOL[type]}</div>
    </div>`;
  }
  
  /* ══════════════════════════════════════════
     RESOLVE ROUND
  ══════════════════════════════════════════ */
  function resolveRound(){
    const p1=state.p1.type, p2=state.p2.type;
    let res;
    if(p1===p2){res='draw'}
    else if((p1==='rock'&&p2==='scissors')||(p1==='paper'&&p2==='rock')||(p1==='scissors'&&p2==='paper')){res='p1win'}
    else{res='p2win'}
  
    const banner=document.getElementById('resultBanner');
    banner.className='result-banner';
  
    if(res==='draw'){
      state.p1.draws++;state.p2.draws++;
      banner.textContent='⚖️ EMPATE!';
      banner.classList.add('show','draw');
      Audio.draw();
      addHistory('draw',`R${state.round}: Empate — ${TYPE_LABEL[p1]} vs ${TYPE_LABEL[p2]}`);
    } else if(res==='p1win'){
      state.p1.wins++;state.p2.losses++;
      banner.textContent='🎉 VOCÊ VENCEU!';
      banner.classList.add('show','win');
      Audio.victory();
      fireworks();
      document.querySelector('.p1-zone').classList.add('glow-win');
      addHistory('win',`R${state.round}: Vitória — ${TYPE_LABEL[p1]} > ${TYPE_LABEL[p2]}`);
    } else {
      state.p2.wins++;state.p1.losses++;
      banner.textContent='💀 IA VENCEU!';
      banner.classList.add('show','lose');
      Audio.defeat();
      document.querySelector('.p2-zone').classList.add('shake');
      addHistory('lose',`R${state.round}: Derrota — ${TYPE_LABEL[p1]} < ${TYPE_LABEL[p2]}`);
    }
  
    updateScores();
    state.round++;
  
    setTimeout(()=>{
      resetRound();
      document.querySelector('.p1-zone').className='player-zone p1-zone';
      document.querySelector('.p2-zone').className='player-zone p2-zone';
    },3000);
  }
  
  /* ══════════════════════════════════════════
     UI HELPERS
  ══════════════════════════════════════════ */
  function updateScores(){
    document.getElementById('p1Wins').textContent=state.p1.wins;
    document.getElementById('p1Losses').textContent=state.p1.losses;
    document.getElementById('p1Draws').textContent=state.p1.draws;
    document.getElementById('p2Wins').textContent=state.p2.wins;
    document.getElementById('p2Losses').textContent=state.p2.losses;
    document.getElementById('p2Draws').textContent=state.p2.draws;
  }
  
  function addHistory(type,text){
    const li=document.createElement('li');
    li.className=type==='p1win'?'win':type==='p2win'?'lose':type;
    const icon=type==='win'?'🟢':type==='lose'?'🔴':'🟡';
    li.textContent=`${icon} ${text}`;
    const list=document.getElementById('historyList');
    list.prepend(li);
    // keep max 20
    while(list.children.length>20)list.removeChild(list.lastChild);
  }
  
  function resetRound(){
    document.getElementById('p1Cards').style.display='flex';
    document.getElementById('p1Result').style.display='none';
    document.getElementById('p2Result').innerHTML=`<div class="idle-placeholder"><p>Aguardando duelo...</p></div>`;
    document.querySelectorAll('#p1Cards .game-card').forEach(c=>c.classList.remove('selected'));
    document.getElementById('duelBtn').disabled=true;
    document.getElementById('resultBanner').className='result-banner';
    state.p1.selected=null;state.p1.type=null;
    state.p2.selected=null;state.p2.type=null;
    state.busy=false;
  }
  
  function resetGame(){
    state={
      p1:{wins:0,losses:0,draws:0,selected:null,type:null},
      p2:{wins:0,losses:0,draws:0,selected:null,type:null},
      history:[],round:1,busy:false
    };
    document.getElementById('historyList').innerHTML='';
    updateScores();
    resetRound();
  }
  
  function fireworks(){
    const cols=['#ffd700','#ff0040','#00d4ff','#b026ff','#00ff88'];
    for(let i=0;i<25;i++){
      setTimeout(()=>{
        const el=document.createElement('div');
        el.className='firework';
        el.style.cssText=`
          width:8px;height:8px;
          top:${10+Math.random()*70}%;
          left:${10+Math.random()*80}%;
          background:${cols[Math.floor(Math.random()*cols.length)]};
        `;
        document.body.appendChild(el);
        setTimeout(()=>el.remove(),800);
      },i*80);
    }
  }
  
  /* ══════════════════════════════════════════
     INIT
  ══════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded',()=>{
    spawnParticles();
    Audio.init();
    // unlock audio on first interaction
    document.addEventListener('click',()=>{
      if(Audio.ctx&&Audio.ctx.state==='suspended')Audio.ctx.resume();
    },{once:true});
  });