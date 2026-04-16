const albums=[
  {id:'hillsong',name:'Christian Worship',genre:'Christian Worship',emoji:'✝',
   grad:'linear-gradient(135deg,#3a1c71,#d76d77)',dot:'#8b3fa8',
   songs:[
    {title:'Oceans (Where Feet May Fail)',artist:'Hillsong United',dur:'8:56',src:'songs/Hillsong United - Oceans (Where Feet May Fail).mp3'},
    {title:'What a Beautiful Name',artist:'Hillsong Worship',dur:'5:29',src:'songs/Hillsong Worship - What a Beautiful Name.mp3'},
    {title:'Cornerstone',artist:'Hillsong Worship',dur:'5:11',src:'songs/Hillsong Worship - Cornerstone.mp3'},
    {title:'Mighty to Save',artist:'Hillsong Worship',dur:'4:37',src:'songs/Hillsong Worship - Mighty to Save.mp3'},
    {title:'Shout to the Lord',artist:'Hillsong Worship',dur:'5:02',src:'songs/Hillsong Worship - Shout to the Lord.mp3'},
  ]},
  {id:'kpop',name:'K-Pop',genre:'Korean Pop',emoji:'⭐',
   grad:'linear-gradient(135deg,#f953c6,#b91d73)',dot:'#e040a0',
   songs:[
    {title:'Dynamite',artist:'BTS',dur:'3:19',src:'songs/BTS - Dynamite.mp3'},
    {title:'How You Like That',artist:'BLACKPINK',dur:'2:55',src:'songs/BLACKPINK - How You Like That.mp3'},
    {title:'Next Level',artist:'aespa',dur:'3:35',src:'songs/aespa - Next Level.mp3'},
    {title:'Butter',artist:'BTS',dur:'2:44',src:'songs/BTS - Butter.mp3'},
    {title:'Pink Venom',artist:'BLACKPINK',dur:'3:05',src:'songs/BLACKPINK - Pink Venom.mp3'},
  ]},
  {id:'opm',name:'OPM',genre:'Original Pilipino Music',emoji:'🎸',
   grad:'linear-gradient(135deg,#f7971e,#ffd200)',dot:'#d4900a',
   songs:[
    {title:'Faithfully Yours',artist:'Side A',dur:'4:22',src:'songs/Side A - Faithfully Yours.mp3'},
    {title:'Hanggang',artist:'Wency Cornejo',dur:'4:48',src:'songs/Wency Cornejo - Hanggang.mp3'},
    {title:'Narda',artist:'Kamikazee',dur:'4:05',src:'songs/Kamikazee - Narda.mp3'},
    {title:'Pare Ko',artist:'Eraserheads',dur:'4:15',src:'songs/Eraserheads - Pare Ko.mp3'},
    {title:'Leaving Me',artist:'Johnoy Danao',dur:'3:58',src:'songs/Johnoy Danao - Leaving Me.mp3'},
  ]},
  {id:'classical',name:'studi yea',genre:'Classical Music',emoji:'🎻',
   grad:'linear-gradient(135deg,#232526,#414345)',dot:'#666',
   songs:[
    {title:'Für Elise',artist:'Ludwig van Beethoven',dur:'3:28',src:'songs/Ludwig van Beethoven - Für Elise.mp3'},
    {title:'Moonlight Sonata',artist:'Ludwig van Beethoven',dur:'5:15',src:'songs/Ludwig van Beethoven - Moonlight Sonata.mp3'},
    {title:'Canon in D',artist:'Johann Pachelbel',dur:'4:52',src:'songs/Johann Pachelbel - Canon in D.mp3'},
    {title:'Clair de Lune',artist:'Claude Debussy',dur:'5:00',src:'songs/Claude Debussy - Clair de Lune.mp3'},
    {title:'The Four Seasons — Spring',artist:'Antonio Vivaldi',dur:'10:42',src:'songs/Antonio Vivaldi - The Four Seasons — Spring.mp3'},
  ]},
  {id:'lany',name:'LANY',genre:'Alternative Pop',emoji:'🌙',
   grad:'linear-gradient(135deg,#0f0c29,#302b63)',dot:'#5c54c8',
   songs:[
    {title:'ILYSB',artist:'LANY',dur:'3:30',src:'songs/LANY - ILYSB.mp3'},
    {title:'Good Guys',artist:'LANY',dur:'3:14',src:'songs/LANY - Good Guys.mp3'},
    {title:'Pink Skies',artist:'LANY',dur:'3:42',src:'songs/LANY - Pink Skies.mp3'},
    {title:'Super Far',artist:'LANY',dur:'3:23',src:'songs/LANY - Super Far.mp3'},
    {title:'Malibu Nights',artist:'LANY',dur:'3:18',src:'songs/LANY - Malibu Nights.mp3'},
  ]},
];

let curAlbum=null,curIdx=-1,playing=false,shuffle=false,repeat=false;
const liked=new Set();
const aud=document.getElementById('aud');

const fmt=s=>{const m=Math.floor(s/60),ss=Math.floor(s%60);return m+':'+(ss<10?'0':'')+ss};

function buildSidebar(){
  document.getElementById('sideAlbums').innerHTML=albums.map(a=>
    `<button class="nav-btn" id="snav-${a.id}" onclick="openAlbum('${a.id}')">
      <span class="album-dot" style="background:${a.dot}"></span>${a.name}
    </button>`).join('');
}

function setActiveNav(id){
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.remove('active'));
  const el=document.getElementById(id);
  if(el)el.classList.add('active');
}

function showHome(){
  setActiveNav('homeBtn');
  document.getElementById('content').innerHTML=`
    <div class="page-title">Welcome back 👋</div>
    <p class="page-sub">Browse your albums below</p>
    <div class="albums-grid">${albums.map(a=>`
      <div class="album-card ${curAlbum&&curAlbum.id===a.id?'active':''}" id="acard-${a.id}" onclick="openAlbum('${a.id}')">
        <div class="album-cover" style="background:${a.grad}">
          <span>${a.emoji}</span>
          <div class="cover-overlay"><div class="big-play">▶</div></div>
        </div>
        <div class="album-name">${a.name}</div>
        <div class="album-genre">${a.genre}</div>
      </div>`).join('')}
    </div>
    ${curAlbum?tracklistHTML(curAlbum):''}`;
}

function tracklistHTML(album){
  return`<div class="tracklist-box" id="tl-${album.id}">
    <div class="tracklist-head">
      <div class="tl-cover" style="background:${album.grad}">${album.emoji}</div>
      <div class="tl-info">
        <h2>${album.name}</h2>
        <p>${album.genre} · ${album.songs.length} songs</p>
      </div>
    </div>
    ${album.songs.map((s,i)=>rowHTML(album,s,i)).join('')}
  </div>`;
}

function rowHTML(album,song,i){
  const active=curAlbum&&curAlbum.id===album.id&&curIdx===i;
  const numContent=active&&playing
    ?`<div class="eq"><span></span><span></span><span></span></div>`
    :(i+1);
  return`<div class="track-row ${active?'playing':''}" id="row-${album.id}-${i}" onclick="playSong('${album.id}',${i})">
    <div class="track-num">${numContent}</div>
    <div class="track-info">
      <div class="track-title">${song.title}</div>
      <div class="track-artist">${song.artist}</div>
    </div>
    <div class="track-dur">${song.dur}</div>
  </div>`;
}

function openAlbum(id){
  curAlbum=albums.find(a=>a.id===id);
  setActiveNav('snav-'+id);
  document.getElementById('content').innerHTML=`
    <div class="page-title">${curAlbum.name}</div>
    <p class="page-sub">${curAlbum.genre} · ${curAlbum.songs.length} tracks</p>
    ${tracklistHTML(curAlbum)}`;
}

function playSong(albumId,idx){
  curAlbum=albums.find(a=>a.id===albumId);
  curIdx=idx;
  const song=curAlbum.songs[idx];
  aud.src=song.src;
  aud.volume=document.getElementById('volSlider').value/100;
  aud.play().catch(()=>{});
  playing=true;
  document.getElementById('ppBtn').textContent='⏸';
  document.getElementById('nowCover').style.background=curAlbum.grad;
  document.getElementById('nowCover').textContent=curAlbum.emoji;
  document.getElementById('nowTitle').textContent=song.title;
  document.getElementById('nowArtist').textContent=song.artist;
  refreshRows();
}

function refreshRows(){
  document.querySelectorAll('.track-row').forEach(r=>r.classList.remove('playing'));
  const row=document.getElementById(`row-${curAlbum.id}-${curIdx}`);
  if(row){
    row.classList.add('playing');
    const num=row.querySelector('.track-num');
    if(num&&playing)num.innerHTML=`<div class="eq"><span></span><span></span><span></span></div>`;
    else if(num)num.textContent=curIdx+1;
  }
  document.querySelectorAll('.album-card').forEach(c=>c.classList.remove('active'));
  const ac=document.getElementById('acard-'+curAlbum.id);
  if(ac)ac.classList.add('active');
  const hk=curAlbum.id+'-'+curIdx;
  const hb=document.getElementById('heartBtn');
  hb.textContent=liked.has(hk)?'♥':'♡';
  hb.className='heart'+(liked.has(hk)?' liked':'');
}

function togglePlay(){
  if(!curAlbum||curIdx<0){playSong(albums[0].id,0);return;}
  if(playing){aud.pause();playing=false;document.getElementById('ppBtn').textContent='▶';}
  else{aud.play().catch(()=>{});playing=true;document.getElementById('ppBtn').textContent='⏸';}
  refreshRows();
}

function nextTrack(){
  if(!curAlbum)return;
  const next=shuffle?Math.floor(Math.random()*curAlbum.songs.length):(curIdx+1)%curAlbum.songs.length;
  playSong(curAlbum.id,next);
}

function prevTrack(){
  if(!curAlbum)return;
  if(aud.currentTime>3){aud.currentTime=0;return;}
  const prev=(curIdx-1+curAlbum.songs.length)%curAlbum.songs.length;
  playSong(curAlbum.id,prev);
}

function toggleShuffle(){shuffle=!shuffle;document.getElementById('shuffleBtn').classList.toggle('on',shuffle)}
function toggleRepeat(){repeat=!repeat;aud.loop=repeat;document.getElementById('repeatBtn').classList.toggle('on',repeat)}
function toggleLike(){
  if(!curAlbum||curIdx<0)return;
  const k=curAlbum.id+'-'+curIdx;
  liked.has(k)?liked.delete(k):liked.add(k);
  refreshRows();
}

function downloadSong(){
  if(!curAlbum||curIdx<0)return;
  const song=curAlbum.songs[curIdx];
  const link=document.createElement('a');
  link.href=song.src;
  link.download=`${song.title}.mp3`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function extractSong(){
  if(!curAlbum||curIdx<0){
    console.log('No song currently selected.');
    return;
  }
  const song=curAlbum.songs[curIdx];
  const songData={
    title:song.title,
    artist:song.artist,
    album:curAlbum.name,
    genre:curAlbum.genre,
    duration:song.dur,
    src:song.src
  };
  console.log('Extracted Song Data:',songData);
  return songData;
}

function seekClick(e){
  if(!aud.duration)return;
  const r=document.getElementById('progTrack').getBoundingClientRect();
  aud.currentTime=((e.clientX-r.left)/r.width)*aud.duration;
}

function setVol(v){
  aud.volume=v/100;
  document.getElementById('volBtn').textContent=v==0?'🔇':v<50?'🔉':'🔊';
}

function toggleMute(){
  const sl=document.getElementById('volSlider');
  if(aud.volume>0){aud._pv=aud.volume;aud.volume=0;sl.value=0;}
  else{aud.volume=aud._pv||0.8;sl.value=(aud._pv||0.8)*100;}
  setVol(sl.value);
}

function handleSearch(q){
  q=q.trim().toLowerCase();
  if(!q){showHome();return;}
  const results=[];
  albums.forEach(a=>a.songs.forEach((s,i)=>{
    if(s.title.toLowerCase().includes(q)||s.artist.toLowerCase().includes(q)||a.name.toLowerCase().includes(q))
      results.push({a,s,i});
  }));
  document.getElementById('content').innerHTML=`
    <div class="page-title">Results for "${q.replace(/</g,'&lt;')}"</div>
    <p class="page-sub">${results.length} track${results.length!==1?'s':''} found</p>
    ${results.length?`<div class="tracklist-box">${results.map(r=>`
      <div class="track-row ${curAlbum&&curAlbum.id===r.a.id&&curIdx===r.i?'playing':''}" onclick="playSong('${r.a.id}',${r.i})">
        <div class="track-num" style="width:34px;height:34px;background:${r.a.grad};border-radius:6px;display:flex;align-items:center;justify-content:center">${r.a.emoji}</div>
        <div class="track-info">
          <div class="track-title">${r.s.title}</div>
          <div class="track-artist">${r.s.artist} · ${r.a.name}</div>
        </div>
        <div class="track-dur">${r.s.dur}</div>
      </div>`).join('')}</div>`
    :'<p style="color:#7a7a7a;margin-top:40px;text-align:center">No tracks found.</p>'}`;
}

aud.addEventListener('timeupdate',()=>{
  if(!aud.duration)return;
  const p=(aud.currentTime/aud.duration)*100;
  document.getElementById('progFill').style.width=p+'%';
  document.getElementById('progThumb').style.left=p+'%';
  document.getElementById('curTime').textContent=fmt(aud.currentTime);
  document.getElementById('durTime').textContent=fmt(aud.duration);
});

aud.addEventListener('ended',()=>{if(!repeat)nextTrack()});
aud.addEventListener('play',()=>{playing=true;document.getElementById('ppBtn').textContent='⏸';refreshRows()});
aud.addEventListener('pause',()=>{playing=false;document.getElementById('ppBtn').textContent='▶';refreshRows()});

document.addEventListener('DOMContentLoaded',()=>{
  buildSidebar();
  showHome();
});
