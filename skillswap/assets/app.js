/* ===========================================================
   易技 SkillSwap · 公共逻辑
   =========================================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ---------- 图标 ---------- */
const ICON = {
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.4-3 8-7 9-4-1-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.2c-.6-.7-1.5-1.1-2.5-1.1-1.5 0-2.6.8-2.6 2s1.1 1.7 2.6 2c1.5.3 2.6.8 2.6 2s-1.1 2-2.6 2c-1 0-1.9-.4-2.5-1.1"/><path d="M12 6.4v11.2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 19.5c.6-3 2.8-4.7 5.5-4.7s4.9 1.7 5.5 4.7"/><path d="M16 5.6a3 3 0 010 5.8M17.5 14.9c1.7.5 2.8 2 3.2 4"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h7l5 5v12H6z"/><path d="M13 3.5v5h5M9 13h6M9 16.5h4"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5.5l10 6.5-10 6.5z"/></svg>'
};

/* ---------- 状态（localStorage 演示持久化） ---------- */
const STORE_KEY = 'skillswap.v1';

function loadState() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { s = null; }
  if (!s) {
    s = {
      coins: ME.coins,
      exchanges: JSON.parse(JSON.stringify(EXCHANGES)),
      rated: []
    };
  }
  return s;
}
function saveState(s) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
}
let STATE = loadState();

function userById(id) { return USERS.find(u => u.id === id); }

/* ---------- 匹配引擎 ---------- */
function computeMatch(me, u) {
  const myTeach = new Set(me.teach);
  const myLearn = new Set(me.learn);
  const theirTeach = u.teach || [];
  const theirLearn = u.learn || [];

  // 我能教 TA 想学的
  const iCanTeach = theirLearn.filter(s => myTeach.has(s));
  // TA 能教我想学的
  const theyCanTeach = theirTeach.filter(s => myLearn.has(s));

  // 相近但不完全对口的技能（技能图谱降级匹配）
  const nearTeach = [];
  theirTeach.forEach(s => {
    if (myLearn.has(s)) return;
    me.learn.forEach(want => {
      if ((NEAR[want] || []).includes(s) && !nearTeach.includes(s)) nearTeach.push(s);
    });
  });
  const nearLearn = [];
  theirLearn.forEach(s => {
    if (myTeach.has(s)) return;
    me.teach.forEach(can => {
      if ((NEAR[can] || []).includes(s) && !nearLearn.includes(s)) nearLearn.push(s);
    });
  });

  const double = iCanTeach.length > 0 && theyCanTeach.length > 0;

  let score;
  if (double) score = 52;
  else if (theyCanTeach.length) score = 26;
  else if (iCanTeach.length) score = 22;
  else if (nearTeach.length) score = 18;
  else score = 6;

  // 时段重合
  const overlap = (u.avail || []).filter(t => me.avail.includes(t));
  score += Math.min(14, overlap.length * 7);

  // 形式与距离
  let modeNote = '';
  if (u.mode === '线上') { score += 6; modeNote = '线上可约'; }
  else if (u.dist <= 2) { score += 10; modeNote = `相距 ${u.dist} km`; }
  else if (u.dist <= 5) { score += 5; modeNote = `相距 ${u.dist} km`; }
  else { score += 2; modeNote = `相距 ${u.dist} km`; }

  // 信用
  score += Math.min(12, Math.round((u.credit - 78) * 0.55));

  score = Math.max(5, Math.min(98, score));

  const reasons = [];
  if (double) reasons.push({ t: '双向互补', k: 'green' });
  if (theyCanTeach.length) reasons.push({ t: 'TA 会 ' + theyCanTeach[0], k: 'line' });
  if (iCanTeach.length) reasons.push({ t: 'TA 想学 ' + iCanTeach[0], k: 'terra' });
  if (overlap.length) reasons.push({ t: `时段重合 ${overlap.length} 段`, k: 'line' });
  if (modeNote) reasons.push({ t: modeNote, k: 'line' });
  if (!theyCanTeach.length && nearTeach.length) reasons.push({ t: '相近技能 ' + nearTeach[0], k: 'gold' });

  return {
    score, double, iCanTeach, theyCanTeach, nearTeach, nearLearn, overlap, reasons,
    kind: double ? 'double' : (iCanTeach.length && !theyCanTeach.length ? 'want' : (theyCanTeach.length ? 'one' : 'near'))
  };
}

function ranked(me) {
  return USERS
    .map(u => ({ u, m: computeMatch(me, u) }))
    .sort((a, b) => b.m.score - a.m.score);
}

/* ---------- 渲染片段 ---------- */
function avatar(u, size) {
  return `<span class="avatar" style="background:${u.color}${size ? `;width:${size}px;height:${size}px;font-size:${Math.round(size * .38)}px` : ''}">${u.initial}</span>`;
}

function ringHTML(score) {
  return `<div class="ring ${score < 55 ? 'low' : ''}" style="--p:${score}"><b>${score}<i>%</i></b></div>`;
}

function matchCardHTML(u, m, opts = {}) {
  const compact = opts.compact;
  const lines = [];
  if (m.theyCanTeach.length) {
    lines.push(`<div class="ex-line"><span class="ex-ico up">学</span><em>TA 能教我</em><b>${m.theyCanTeach.join(' · ')}</b></div>`);
  } else if (m.nearTeach.length) {
    lines.push(`<div class="ex-line"><span class="ex-ico up">近</span><em>相近技能</em><b>${m.nearTeach.join(' · ')}</b></div>`);
  } else {
    lines.push(`<div class="ex-line"><span class="ex-ico up">学</span><em>暂无可换</em><b style="color:var(--ink-3)">先看 TA 想要什么</b></div>`);
  }
  if (m.iCanTeach.length) {
    lines.push(`<div class="ex-line"><span class="ex-ico down">教</span><em>我能教 TA</em><b>${m.iCanTeach.join(' · ')}</b></div>`);
  } else if (m.nearLearn.length) {
    lines.push(`<div class="ex-line"><span class="ex-ico down">近</span><em>我能沾边</em><b>${m.nearLearn.join(' · ')}</b></div>`);
  } else {
    lines.push(`<div class="ex-line"><span class="ex-ico down">教</span><em>暂不用我教</em><b style="color:var(--ink-3)">—</b></div>`);
  }

  const honest = (m.kind === 'want' || m.kind === 'near')
    ? `<div class="honest">${m.kind === 'want' ? '单向需求：TA 需要你，你暂时用不上 TA。可以用技点兑换，TA 赚技点。' : '不完全对口：技能相近但不相同，适合当入门引路人。'}</div>`
    : '';

  return `
  <article class="mcard">
    <div class="mcard-top">
      <div class="person">
        ${avatar(u)}
        <div style="min-width:0">
          <div class="person-name">${u.name}</div>
          <div class="person-meta">${u.role}</div>
        </div>
      </div>
      ${ringHTML(m.score)}
    </div>
    <div class="exchange-lines">${lines.join('')}</div>
    ${compact ? '' : `<div class="reasons">${m.reasons.map(r => `<span class="tag tag-${r.k} tag-sm">${r.t}</span>`).join('')}</div>`}
    <div class="reasons"><span class="tag tag-line tag-sm">${u.area}</span><span class="tag tag-line tag-sm">信用 ${u.credit}</span><span class="tag tag-line tag-sm">已换 ${u.swaps} 次</span></div>
    ${honest}
    <div class="mcard-foot">
      <button class="btn btn-primary btn-sm" onclick="openDeal('${u.id}')">发起交换</button>
      <button class="btn btn-ghost btn-sm" onclick="openProfile('${u.id}')">看技能名片</button>
    </div>
  </article>`;
}

/* ---------- 导航 ---------- */
function mountNav(active) {
  const links = [
    ['index.html', '发现', 'home'],
    ['match.html', '匹配', 'match'],
    ['publish.html', '发布技能', 'publish'],
    ['exchange.html', '我的交换', 'exchange'],
    ['about.html', '设计说明', 'about']
  ];
  const html = `
  <header class="nav">
    <div class="wrap nav-in">
      <a class="brand" href="index.html">
        <span class="brand-mark">${ICON.swap}</span>
        <span class="brand-name">易技<em>SkillSwap</em></span>
      </a>
      <nav class="nav-links">
        ${links.map(([href, label, key]) => `<a href="${href}" class="${active === key ? 'on' : ''}">${label}</a>`).join('')}
      </nav>
      <div class="nav-right">
        <span class="coin-pill" title="技点：教学时长存下来的通用凭证"><i>技</i>${STATE.coins.toFixed(1)} 技点</span>
        <a class="avatar" href="profile.html" title="${ME.name}">${ME.initial}</a>
      </div>
    </div>
  </header>`;
  document.body.insertAdjacentHTML('afterbegin', html);
}

function toast(msg) {
  let t = $('#toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `${ICON.check}<span>${msg}</span>`;
  t.classList.add('show');
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ---------- 交换邀约弹窗 ---------- */
function ensureOverlay() {
  let o = $('#overlay');
  if (!o) {
    o = document.createElement('div');
    o.id = 'overlay';
    o.className = 'overlay';
    o.innerHTML = '<div class="modal" id="modal"></div>';
    o.addEventListener('click', e => { if (e.target === o) closeModal(); });
    document.body.appendChild(o);
  }
  return o;
}
function closeModal() { const o = $('#overlay'); if (o) o.classList.remove('show'); }

function openDeal(uid) {
  const u = userById(uid);
  const m = computeMatch(ME, u);
  const teachOpts = m.iCanTeach.length ? m.iCanTeach : ME.teach;
  const learnOpts = m.theyCanTeach.length ? m.theyCanTeach : (m.nearTeach.length ? m.nearTeach : ME.learn);

  const o = ensureOverlay();
  $('#modal').innerHTML = `
    <div class="modal-head">
      <div>
        <h3>向 ${u.name} 发起交换</h3>
        <p>${u.area} · 信用 ${u.credit} · 已完成 ${u.swaps} 次交换</p>
      </div>
      <button class="close-x" onclick="closeModal()">${ICON.close}</button>
    </div>
    <div class="modal-body">
      <div class="pair-row">
        <div class="deal-box">
          <div class="lbl">你教</div>
          <select class="inp select-wrap" id="dTeach" style="height:38px;margin-top:6px;border:none;background:transparent;padding:0;font-weight:600">
            ${teachOpts.map(s => `<option>${s}</option>`).join('')}
          </select>
        </div>
        <div class="mid" style="color:var(--ink-3)">${ICON.swap}</div>
        <div class="deal-box">
          <div class="lbl">你学</div>
          <select class="inp select-wrap" id="dLearn" style="height:38px;margin-top:6px;border:none;background:transparent;padding:0;font-weight:600">
            ${learnOpts.map(s => `<option>${s}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="field">
        <label>上课形式</label>
        <div class="timegrid" id="dMode">
          <button type="button" class="on" data-v="线上 · 腾讯会议">线上</button>
          <button type="button" data-v="线下 · ${u.area}">线下（${u.area}）</button>
          <button type="button" data-v="异步 · 录屏 + 作业批改">异步</button>
        </div>
      </div>

      <div class="field">
        <label>每次时长 <span class="hint">1 小时 = 1 技点，双方均等</span></label>
        <div class="timegrid" id="dMin">
          <button type="button" data-v="45">45 分钟</button>
          <button type="button" class="on" data-v="60">60 分钟</button>
          <button type="button" data-v="90">90 分钟</button>
        </div>
      </div>

      <div class="field">
        <label>第一次的时间</label>
        <input class="inp" type="text" id="dWhen" value="${m.double ? '本周六 15:00' : '待商量'}" placeholder="例如：本周六 15:00">
      </div>

      <div class="field" style="margin-bottom:0">
        <label>第一次想达成的目标 <span class="hint">写清楚，「第一节课」才不像闲聊</span></label>
        <textarea class="inp" id="dGoal" rows="2" placeholder="例如：第一节课学会 C、G、Am、F 四个和弦，能弹完《晴天》副歌">${m.double ? '第一节课互相摸底：TA 教我持琴与四个基础和弦，我教 TA 用手机拍一张能当头像的照片。' : ''}</textarea>
      </div>

      <div class="note-box" style="display:flex;gap:10px;align-items:flex-start">
        <span style="color:var(--green);flex:0 0 auto;margin-top:2px">${ICON.shield}</span>
        <span>双方各押 <b>1 技点</b>。按时完成即退回并结算；无故爽约，技点归对方。这是为了让「约了不来」有成本。</span>
      </div>

      <div class="form-actions" style="border:0;padding-top:14px;margin-top:10px">
        <button class="btn btn-primary" id="dSend" style="flex:1">发出邀约（押 1 技点）</button>
        <button class="btn btn-ghost" onclick="closeModal()">再想想</button>
      </div>
    </div>`;

  // 选项组交互
  ['dMode', 'dMin'].forEach(id => {
    const box = $('#' + id);
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      $$('button', box).forEach(x => x.classList.remove('on'));
      b.classList.add('on');
    });
  });

  $('#dSend').addEventListener('click', () => {
    const teach = $('#dTeach').value, learn = $('#dLearn').value;
    const mode = $('#dMode .on').dataset.v;
    const minutes = +$('#dMin .on').dataset.v;
    const when = $('#dWhen').value.trim();
    const goal = $('#dGoal').value.trim();

    STATE.exchanges.unshift({
      id: 'x' + Date.now(), status: 'pending', who: u.id, withTeach: teach, withLearn: learn,
      times: 4, done: 0, mode, minutes,
      nextAt: when || '待商量',
      note: goal || `第一次交换：TA 教我${learn}，我教 TA ${teach}。`,
      agenda: ['确认时间与地点', '商定 4 次课的目标', '交换联系方式']
    });
    STATE.coins = Math.max(0, STATE.coins - 1);
    saveState(STATE);

    $('#modal').innerHTML = `
      <div class="modal-body" style="text-align:center;padding:40px 30px 32px">
        <div class="success-ico">${ICON.check}</div>
        <h3 style="font-family:var(--serif);font-size:23px">邀约已发出</h3>
        <p style="font-size:13.5px;color:var(--ink-2);margin-top:10px;line-height:1.75">
          已通知 ${u.name}。TA 确认后，这次交换会进入「进行中」。<br>
          双方各押 1 技点，完成后自动退回。
        </p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:24px;flex-wrap:wrap">
          <a class="btn btn-primary" href="exchange.html">查看我的交换</a>
          <button class="btn btn-ghost" onclick="closeModal()">继续看别人</button>
        </div>
      </div>`;
  });

  o.classList.add('show');
}

/* ---------- 技能名片弹窗 ---------- */
function openProfile(uid) {
  const u = userById(uid);
  const m = computeMatch(ME, u);
  const o = ensureOverlay();
  $('#modal').innerHTML = `
    <div class="modal-head">
      <div style="display:flex;gap:14px;align-items:center">
        ${avatar(u, 52)}
        <div>
          <h3 style="font-size:20px">${u.name}</h3>
          <p>${u.role} · ${u.area}</p>
        </div>
      </div>
      <button class="close-x" onclick="closeModal()">${ICON.close}</button>
    </div>
    <div class="modal-body">
      <p style="font-size:14px;color:var(--ink-2);line-height:1.8;padding:14px 16px;background:#fff;border:1px solid var(--line);border-radius:14px">${u.bio}</p>

      <div style="display:flex;gap:26px;margin:20px 0 4px">
        <div><b style="font-family:var(--serif);font-size:20px">${u.credit}</b><div style="font-size:11.5px;color:var(--ink-3)">信用分</div></div>
        <div><b style="font-family:var(--serif);font-size:20px">${u.swaps}</b><div style="font-size:11.5px;color:var(--ink-3)">完成交换</div></div>
        <div><b style="font-family:var(--serif);font-size:20px">${m.score}%</b><div style="font-size:11.5px;color:var(--ink-3)">与你匹配</div></div>
      </div>

      <div class="skill-col" style="margin-top:18px">
        <h4>TA 能教</h4>
        <div class="skillcol-list">${u.teach.map(s => `<span class="tag tag-green">${s}</span>`).join('')}</div>
        <div style="font-size:12px;color:var(--ink-3);margin-top:8px">${u.level}</div>
      </div>
      <div class="skill-col">
        <h4>TA 想学</h4>
        <div class="skillcol-list">${u.learn.map(s => `<span class="tag tag-terra">${s}</span>`).join('')}</div>
      </div>

      <div class="skill-col">
        <h4>技能凭证</h4>
        <div class="skillcol-list">${u.proof.map(s => `<span class="tag tag-line">${s}</span>`).join('')}</div>
      </div>

      <div class="skill-col">
        <h4>可约时段</h4>
        <div class="skillcol-list">${u.avail.map(s => `<span class="tag">${s}</span>`).join('')}<span class="tag">${u.mode}</span></div>
      </div>

      <div class="form-actions" style="border:0;padding-top:18px;margin-top:18px">
        <button class="btn btn-primary" style="flex:1" onclick="closeModal();openDeal('${u.id}')">向 TA 发起交换</button>
      </div>
    </div>`;
  o.classList.add('show');
}

/* ---------- 滚动入场 ---------- */
function initReveal() {
  const items = $$('.rv');
  if (!items.length) return;
  // 兜底：无论动画是否触发，内容都必须可见
  items.forEach(i => i.classList.add('in'));
  if (!('IntersectionObserver' in window)) return;
  // 重新从「未入场」状态开始，做一次入场
  items.forEach(i => i.classList.remove('in'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -30px 0px' });
  items.forEach((i, idx) => { i.style.transitionDelay = (idx % 4) * 55 + 'ms'; io.observe(i); });
  // 保险丝：1 秒后强制显示，避免任何情况下内容留在透明状态
  setTimeout(() => items.forEach(i => i.classList.add('in')), 1000);
}

function mountFooter() {
  const html = `
  <footer class="footer">
    <div class="wrap">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html">
            <span class="brand-mark">${ICON.swap}</span>
            <span class="brand-name">易技<em>SkillSwap</em></span>
          </a>
          <p style="margin-top:14px">把你会的一小时，换成你想学的一小时。<br>
          不收费、不抽成，只把「会的人」和「想学的人」对上。</p>
        </div>
        <div class="footer-cols">
          <div>
            <h5>产品</h5>
            <a href="match.html">双向匹配</a>
            <a href="publish.html">发布技能</a>
            <a href="exchange.html">技点与时间银行</a>
            <a href="profile.html">信用与凭证</a>
          </div>
          <div>
            <h5>了解</h5>
            <a href="about.html">设计说明</a>
            <a href="about.html#cold">冷启动怎么做</a>
            <a href="about.html#model">它怎么活下去</a>
            <a href="about.html#risk">风险与边界</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 易技 SkillSwap · 作品演示，站内人物与数据均为模拟</span>
        <span>深圳 / 香港 · 先做一个城市</span>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', html);
}
