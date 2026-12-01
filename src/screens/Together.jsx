import { useState } from 'react';
import { Button, Chip, CuisineChip, DualPhoto, HomeIndicator, NavBar, Stagger, StatusBar, TabBar } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { FaceStack, FriendAvatar, YouAvatar } from '../components/Character.jsx';
import { useApp } from '../state/AppState.jsx';
import { useNav } from '../state/Navigator.jsx';
import { GROUPS, MOM_POST, STEPH_POST } from '../data/content.js';
import { charSrc } from '../data/assets.js';

export function PostCard({ post, reactions = true, i = 0 }) {
  const nav = useNav();
  const { state, toggleYum, toggleRecipe } = useApp();
  const yum = !!state.yum[post.id];
  const asked = !!state.recipeAsked[post.id];
  return (
    <Stagger as="article" i={i} className="card post">
      <header>
        {post.you ? <YouAvatar size={44} /> : <FriendAvatar ex={post.ava} size={44} />}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p className="t-strong">{post.who}</p>
          <p className="t-small sec">{post.meta}</p>
        </div>
        <CuisineChip cuisine={post.cuisine} />
      </header>
      <DualPhoto post={post} height={380} />
      <p className="t-body">{post.caption}</p>
      <div className="chips">
        {reactions && <Chip selected={yum} aria-pressed={yum} onClick={() => toggleYum(post.id)}>Yum · {post.yum + (yum ? 1 : 0)}</Chip>}
        {!post.you && (
          <Chip selected={asked} aria-pressed={asked} onClick={() => { toggleRecipe(post.id); if (!asked) nav.toast('Asked for the recipe'); }}>
            {asked ? 'Recipe requested' : 'Want the recipe'}
          </Chip>
        )}
        {reactions && !post.you && <Chip tone="brand" onClick={() => nav.toast(`Challenge sent. ${post.who} has a week to cook it`)}>Challenge</Chip>}
      </div>
    </Stagger>
  );
}

function usePosts() {
  const { state } = useApp();
  const list = [];
  if (state.posted) {
    const p = state.posted;
    list.push({ id: 'me', you: true, who: state.username, meta: `${p.groups.join(', ')} · just now`, groups: p.groups, cuisine: p.cuisine, photo: p.photo, selfie: p.selfie, caption: p.caption || p.dish, yum: 0 });
  }
  list.push(STEPH_POST, MOM_POST);
  return list;
}

export function Feed() {
  const nav = useNav();
  const { state, set } = useApp();
  const posts = usePosts().filter((p) => state.feedFilter === 'All groups' || p.groups.includes(state.feedFilter));
  const filters = ['All groups', ...GROUPS.map((g) => g.name), ...state.extraGroups.map((g) => g.name)];
  const challengeDone = state.posted && state.posted.cuisine === 'Nigerian';
  return (
    <>
      <StatusBar />
      <div style={{ position: 'relative', height: 110 }}>
        <h1 className="t-title" style={{ position: 'absolute', left: 24, top: 64 }}>Melting Pot</h1>
        <button className="icon-btn" onClick={() => nav.go('groups')} aria-label="Your groups" style={{ position: 'absolute', right: 24, top: 60 }}>
          <Icon name="group" />
        </button>
      </div>
      <div className="hscroll" role="radiogroup" aria-label="Filter by group" style={{ marginTop: 8 }}>
        {filters.map((g) => (
          <Chip key={g} selected={state.feedFilter === g} role="radio" aria-checked={state.feedFilter === g} onClick={() => set({ feedFilter: g })}>{g}</Chip>
        ))}
      </div>
      <div className="col" style={{ padding: '16px 24px 120px', gap: 16 }}>
        {!challengeDone && (
          <Stagger as="button" i={0} className="row challenge-banner" onClick={() => nav.go('challenge')}>
            <FriendAvatar ex="ex5" size={44} />
            <span className="grow"><span className="t-strong" style={{ display: 'block' }}>Mom challenged you</span><span className="t-small sec">Her jollof rice, before Sunday</span></span>
            <Chip tone="brand">See it</Chip>
          </Stagger>
        )}
        {posts.length ? posts.map((p, i) => <PostCard key={p.id} post={p} i={i + 1} />) : (
          <p className="t-body sec center" style={{ padding: '40px 0' }}>Nothing from {state.feedFilter} yet. Cook something and share it there.</p>
        )}
      </div>
      <TabBar active="feed" />
      <HomeIndicator />
    </>
  );
}

function NewGroupSheet() {
  const nav = useNav();
  const { addGroup } = useApp();
  const [name, setName] = useState('');
  const create = () => {
    if (!name.trim()) return nav.toast('Give your group a name');
    addGroup(name.trim());
    nav.closeSheet();
    nav.toast(`${name.trim()} is ready`);
  };
  return (
    <>
      <h2 className="t-heading" style={{ marginBottom: 16 }}>Start a group</h2>
      <div className="field" style={{ marginBottom: 16 }}>
        <label htmlFor="gName">Group name</label>
        <input id="gName" value={name} onChange={(e) => setName(e.target.value)} placeholder="Sunday dumpling club" autoFocus />
      </div>
      <Button onClick={create}>Create group</Button>
    </>
  );
}

export function Groups() {
  const nav = useNav();
  const { state, set } = useApp();
  const groups = [...GROUPS, ...state.extraGroups];
  return (
    <>
      <StatusBar />
      <NavBar title="Your Groups" />
      <div className="abs col" style={{ left: 24, top: 126, width: 354, gap: 12 }}>
        {groups.map((g, i) => (
          <Stagger as="button" i={i} key={g.name} className="row group-row" onClick={() => { set({ feedFilter: g.name }); nav.back(); }}>
            <FaceStack faces={g.faces} size={44} />
            <span className="grow">
              <span className="t-sub" style={{ display: 'block' }}>{g.name}</span>
              <span className="t-small sec ellipsis">{g.size} · {g.latest}</span>
            </span>
            <span className="muted"><Icon name="chevron" /></span>
          </Stagger>
        ))}
        <Button variant="secondary" style={{ marginTop: 8 }} onClick={() => nav.openSheet(() => <NewGroupSheet />)}>Start a group</Button>
        <p className="t-small sec center">Invite with a link. Only members see what you post, and you can leave any time.</p>
      </div>
      <img src={charSrc('ex4')} alt="" style={{ position: 'absolute', left: 28, top: 610, width: 150, transform: 'rotate(-6deg)' }} />
      <img src={charSrc('ex8')} alt="" style={{ position: 'absolute', left: 226, top: 616, width: 150, transform: 'rotate(6deg)' }} />
      <HomeIndicator />
    </>
  );
}

export function Challenge() {
  const nav = useNav();
  return (
    <>
      <StatusBar />
      <div style={{ position: 'relative', height: 110 }}><NavBar title="From Mom" /></div>
      <div className="col" style={{ padding: '10px 24px 110px', gap: 16 }}>
        <Stagger i={0} className="challenge-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="t-sub">Challenge</span>
            <Chip selected>4 days left</Chip>
          </div>
          <div className="link" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Icon name="spark" />
            <span className="t-small">Cook it by Sunday for a Nigeria stamp and a mystery item</span>
          </div>
        </Stagger>
        <PostCard post={MOM_POST} reactions={false} i={1} />
      </div>
      <div className="cta fill sticky-bottom">
        <Button onClick={() => nav.go('gotime', 'sheet', { challenge: true })}>Accept challenge</Button>
      </div>
    </>
  );
}
