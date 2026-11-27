
import React,{useEffect,useMemo,useState} from "react";
import axios from "axios";
import {Headphones,Search,Plus,ListMusic,Library,Clock3,Sparkles,Pencil,Trash2,X,Music2,Disc3} from "lucide-react";
import Button from "./components/Button";
import Input from "./components/Input";
import Modal from "./components/Modal";
import SongRow from "./components/SongRow";
import PlaylistCard from "./components/PlaylistCard";
import PlayerBar from "./components/PlayerBar";

const KEY="echo-playlists-v1";
const starter=[{id:"made-for-you",name:"Made for you",songIds:[1,4,6,11]},{id:"late-night",name:"Late night drive",songIds:[3,6,8]},{id:"good-mood",name:"Good mood",songIds:[2,7,12]}];
function loadSaved(){try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?v:starter}catch{return starter}}

export default function App(){
 const [songs,setSongs]=useState([]),[loading,setLoading]=useState(true),[loadError,setLoadError]=useState("");
 const [playlists,setPlaylists]=useState(loadSaved),[selectedId,setSelectedId]=useState("made-for-you");
 const [search,setSearch]=useState(""),[genre,setGenre]=useState("All genres"),[modal,setModal]=useState(null),[name,setName]=useState(""),[error,setError]=useState("");
 const [menuId,setMenuId]=useState(null),[currentSong,setCurrentSong]=useState(null),[playing,setPlaying]=useState(false),[mobileOpen,setMobileOpen]=useState(false);
 useEffect(()=>{axios.get("/songs.json").then(r=>setSongs(r.data)).catch(()=>setLoadError("Could not load songs.json. Check the file and refresh.")).finally(()=>setLoading(false))},[]);
 useEffect(()=>{localStorage.setItem(KEY,JSON.stringify(playlists))},[playlists]);
 const selected=playlists.find(p=>p.id===selectedId)||playlists[0];
 const playlistSongs=useMemo(()=>selected?selected.songIds.map(id=>songs.find(s=>s.id===id)).filter(Boolean):[],[selected,songs]);
 const filtered=songs.filter(s=>`${s.title} ${s.artist} ${s.genre}`.toLowerCase().includes(search.toLowerCase())&&(genre==="All genres"||s.genre===genre));
 const genres=["All genres",...new Set(songs.map(s=>s.genre))],total=playlistSongs.reduce((a,s)=>a+s.duration,0),minutes=Math.round(total/60);
 const create=()=>{setName("");setError("");setModal({type:"create"})};
 const rename=p=>{setName(p.name);setError("");setModal({type:"rename",id:p.id});setMenuId(null)};
 const save=()=>{const n=name.trim();if(!n)return setError("Playlist name is required.");if(playlists.some(p=>p.name.toLowerCase()===n.toLowerCase()&&p.id!==modal.id))return setError("A playlist with this name already exists.");if(modal.type==="create"){const id="playlist-"+Date.now();setPlaylists(ps=>[...ps,{id,name:n,songIds:[]}]);setSelectedId(id)}else setPlaylists(ps=>ps.map(p=>p.id===modal.id?{...p,name:n}:p));setModal(null)};
 const removePlaylist=id=>{const p=playlists.find(x=>x.id===id);if(!p)return;if(!window.confirm(`Delete "${p.name}"? This cannot be undone.`))return;const rest=playlists.filter(x=>x.id!==id);setPlaylists(rest);if(selectedId===id)setSelectedId(rest[0]?.id||"");setMenuId(null)};
 const add=s=>{if(selected&&!selected.songIds.includes(s.id))setPlaylists(ps=>ps.map(p=>p.id===selectedId?{...p,songIds:[...p.songIds,s.id]}:p))};
 const remove=s=>setPlaylists(ps=>ps.map(p=>p.id===selectedId?{...p,songIds:p.songIds.filter(id=>id!==s.id)}:p));
 const move=(i,d)=>{const j=i+d;if(j<0||j>=playlistSongs.length)return;const ids=[...selected.songIds];[ids[i],ids[j]]=[ids[j],ids[i]];setPlaylists(ps=>ps.map(p=>p.id===selectedId?{...p,songIds:ids}:p))};
 const play=s=>{setCurrentSong(s);setPlaying(true)};
 const step=d=>{const q=playlistSongs.length?playlistSongs:songs;if(!q.length)return;const i=q.findIndex(s=>s.id===currentSong?.id);play(q[i<0?0:(i+d+q.length)%q.length])};
 return <div className="app-shell" onClick={()=>menuId&&setMenuId(null)}>
  <aside className={`sidebar ${mobileOpen?"sidebar-open":""}`}><div className="brand"><div className="brand-mark"><Headphones size={20}/></div><span>echo<span className="brand-dot">.</span></span><button className="mobile-close" onClick={()=>setMobileOpen(false)}><X size={19}/></button></div>
   <div className="side-section"><p className="side-label">MENU</p><button className="nav-link active"><Library size={18}/>Music library</button><button className="nav-link" onClick={()=>document.getElementById("playlists")?.scrollIntoView({behavior:"smooth"})}><ListMusic size={18}/>Your playlists</button></div>
   <div className="side-section"><div className="side-heading"><p className="side-label">YOUR PLAYLISTS</p><button className="small-add" onClick={create}><Plus size={16}/></button></div>
    {playlists.map((p,i)=><button key={p.id} className={`side-playlist ${selectedId===p.id?"side-selected":""}`} onClick={()=>{setSelectedId(p.id);setMobileOpen(false)}}><span className={`side-playlist-icon side-color-${i%4}`}><Music2 size={14}/></span><span>{p.name}</span></button>)}
    {!playlists.length&&<p className="side-empty">No playlists yet</p>}
   </div>
   <div className="sidebar-bottom"><div className="mini-promo"><Sparkles size={17}/><strong>Your sound, your way.</strong><span>Create playlists for every moment.</span></div><span className="version-label">ECHO MUSIC · 1.0</span></div>
  </aside>
  <main className="main-content"><header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><ListMusic size={21}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>Music library</strong></div><div className="topbar-right"><span className="status-dot"/> <span>Library ready</span><div className="avatar">S</div></div></header>
   <div className="content-wrap">
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span/> YOUR PERSONAL SOUNDTRACK</div><h1>Find your <em>rhythm.</em></h1><p>All your favorite sounds, together in one place.</p></div><div className="hero-graphic"><div className="disc disc-one"><div/><span/></div><div className="disc disc-two"><div/><span/></div><div className="sound-wave">{Array.from({length:9},(_,i)=><i key={i}/>)}</div></div></section>
    <section className="section-block" id="playlists"><div className="section-heading"><div><p className="eyebrow muted">CURATED BY YOU</p><h2>Your playlists</h2></div><Button variant="primary" onClick={create}><Plus size={17}/>Create playlist</Button></div>
     {playlists.length?<div className="playlist-grid">{playlists.map((p,i)=><div key={p.id} className="playlist-card-wrap"><PlaylistCard playlist={p} index={i} selected={selectedId===p.id} onClick={()=>setSelectedId(p.id)} onMenu={()=>setMenuId(menuId===p.id?null:p.id)}/>{menuId===p.id&&<div className="playlist-menu" onClick={e=>e.stopPropagation()}><button onClick={()=>rename(p)}><Pencil size={14}/>Rename</button><button className="danger-text" onClick={()=>removePlaylist(p.id)}><Trash2 size={14}/>Delete</button></div>}</div>)}</div>:<div className="empty-state compact"><ListMusic/><strong>No playlists yet</strong><span>Create your first playlist to get started.</span></div>}
    </section>
    <section className="section-block library-section"><div className="section-heading library-heading"><div><p className="eyebrow muted">THE COLLECTION</p><h2>Explore songs</h2><p className="section-subtitle">Discover something you love and add it to a playlist.</p></div><div className="library-count"><Disc3 size={16}/>{songs.length} TRACKS</div></div>
     <div className="filter-bar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search songs, artists..." aria-label="Search songs"/></div><select value={genre} onChange={e=>setGenre(e.target.value)} aria-label="Filter by genre">{genres.map(g=><option key={g}>{g}</option>)}</select></div>
     <div className="song-table"><div className="table-head"><span># / TITLE</span><span>GENRE</span><span><Clock3 size={14}/> DURATION</span><span/></div>
      {loading?<div className="loading-state"><span className="spinner"/>Loading your music library...</div>:loadError?<div className="empty-state"><strong>Something went wrong</strong><span>{loadError}</span></div>:filtered.length?filtered.map((s,i)=><SongRow key={s.id} song={s} index={i} onPlay={play} action={add}/>):<div className="empty-state"><Search size={25}/><strong>No songs found</strong><span>Try another search or choose a different genre.</span><button className="text-link" onClick={()=>{setSearch("");setGenre("All genres")}}>Clear filters</button></div>}
     </div>
    </section>
    <section className="section-block detail-section"><div className="section-heading detail-heading"><div><p className="eyebrow muted">YOUR SELECTION</p><h2>{selected?.name||"Playlist details"}</h2><p className="section-subtitle">{playlistSongs.length} {playlistSongs.length===1?"song":"songs"} · {minutes} min total duration</p></div>{selected&&<Button onClick={()=>rename(selected)}><Pencil size={15}/>Rename</Button>}</div>
     {playlistSongs.length?<div className="song-table playlist-table"><div className="table-head"><span># / TITLE</span><span>GENRE</span><span><Clock3 size={14}/> DURATION</span><span/></div>{playlistSongs.map((s,i)=><SongRow key={s.id} song={s} index={i} onPlay={play} action={remove} inPlaylist onMoveUp={()=>move(i,-1)} onMoveDown={()=>move(i,1)}/>)}</div>:<div className="empty-state"><Music2 size={27}/><strong>This playlist is waiting for a soundtrack</strong><span>Add songs from the library above. Your playlist will be saved automatically.</span></div>}
    </section>
    <footer className="page-footer">Made for the moments that matter <span>✦</span></footer>
   </div>
  </main>
  <PlayerBar song={currentSong} isPlaying={playing} onToggle={()=>currentSong&&setPlaying(v=>!v)} onNext={()=>step(1)} onPrevious={()=>step(-1)}/>
  {modal&&<Modal title={modal.type==="create"?"Create a playlist":"Rename playlist"} onClose={()=>setModal(null)} onSubmit={save} submitText={modal.type==="create"?"Create playlist":"Save changes"}><Input label="Playlist name" autoFocus value={name} onChange={e=>{setName(e.target.value);setError("")}} onKeyDown={e=>e.key==="Enter"&&save()} placeholder="e.g. Sunday mornings" maxLength={40}/>{error&&<p className="form-error">{error}</p>}<p className="modal-hint">Names are required and must be unique.</p></Modal>}
 </div>
}
