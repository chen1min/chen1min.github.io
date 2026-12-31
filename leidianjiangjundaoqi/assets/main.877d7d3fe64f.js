
(function(){
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  function closeNav(){
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
    navToggle.setAttribute('aria-label','展开导航菜单');
  }
  function openNav(){
    mainNav.classList.add('open');
    navToggle.setAttribute('aria-expanded','true');
    navToggle.setAttribute('aria-label','收起导航菜单');
  }
  navToggle.addEventListener('click', function(){
    if(mainNav.classList.contains('open')){ closeNav(); } else { openNav(); }
  });
  mainNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 1024){ closeNav(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && mainNav.classList.contains('open')){ closeNav(); }
  });
  window.addEventListener('resize', function(){
    if(window.innerWidth >= 1024){ closeNav(); }
  });

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- 搜索 + 标签筛选 ---------- */
  var searchInput = document.getElementById('searchInput');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardGrid .entry'));
  var resultTip = document.getElementById('resultTip');
  var cardGrid = document.getElementById('cardGrid');
  var emptyEl = null;
  var currentFilter = 'all';

  function ensureEmptyState(){
    if(!emptyEl){
      emptyEl = document.createElement('div');
      emptyEl.className = 'empty-state';
      emptyEl.textContent = '没有找到匹配的主题。试试更换关键词，或点击“全部”标签恢复完整列表。';
      cardGrid.appendChild(emptyEl);
    }
    return emptyEl;
  }

  function applyFilter(){
    var kw = (searchInput.value || '').trim().toLowerCase();
    var shown = 0;

    cards.forEach(function(card){
      var tags = (card.getAttribute('data-tags') || '');
      var text = (card.textContent || '').toLowerCase();
      var tagMatch = (currentFilter === 'all') || (tags.indexOf(currentFilter) !== -1);
      var kwMatch = (kw === '') || (text.indexOf(kw) !== -1);
      var visible = tagMatch && kwMatch;
      card.style.display = visible ? '' : 'none';
      if(visible){ shown++; }
    });

    var empty = ensureEmptyState();
    empty.style.display = shown === 0 ? 'block' : 'none';

    if(shown === 0){
      resultTip.textContent = '未找到匹配主题：' + (kw ? '关键词“' + kw + '”' : '') +
        (currentFilter !== 'all' ? '（标签：' + currentFilter + '）' : '') + '。';
    } else if(kw === '' && currentFilter === 'all'){
      resultTip.textContent = '共 ' + cards.length + ' 条主题，当前显示全部。';
    } else {
      var parts = [];
      if(currentFilter !== 'all'){ parts.push('标签“' + currentFilter + '”'); }
      if(kw !== ''){ parts.push('关键词“' + kw + '”'); }
      resultTip.textContent = '已按' + parts.join('与') + '筛选，显示 ' + shown + ' / ' + cards.length + ' 条主题。';
    }
  }

  searchInput.addEventListener('input', applyFilter);
  searchInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
      e.preventDefault();
      applyFilter();
      showToast('已按关键词筛选主题');
    }
  });

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){
        c.classList.remove('active');
        c.setAttribute('aria-pressed','false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed','true');
      currentFilter = chip.getAttribute('data-filter');
      applyFilter();
    });
  });

  /* ---------- 点赞 ---------- */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var liked = btn.classList.toggle('liked');
      var countEl = btn.querySelector('.like-count');
      var base = parseInt(btn.getAttribute('data-likes'), 10);
      btn.setAttribute('aria-pressed', liked ? 'true' : 'false');
      if(liked){
        countEl.textContent = String(base + 1);
        btn.setAttribute('data-likes', String(base + 1));
        showToast('已标记为喜欢');
      } else {
        countEl.textContent = String(base - 1);
        btn.setAttribute('data-likes', String(base - 1));
        showToast('已取消喜欢标记');
      }
    });
  });

  /* ---------- FAQ 折叠 ---------- */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var item = q.parentElement;
      var isOpen = item.classList.toggle('open');
      q.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyLinkBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制到剪贴板');
      }).catch(function(){
        fallbackCopy(url);
      });
    } else {
      fallbackCopy(url);
    }
  });
  function fallbackCopy(url){
    var ta = document.createElement('textarea');
    ta.value = url;
    ta.setAttribute('readonly','');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try{
      document.execCommand('copy');
      showToast('链接已复制到剪贴板');
    }catch(err){
      showToast('复制失败，请手动复制地址栏链接');
    }
    document.body.removeChild(ta);
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  function toggleToTop(){
    if(window.pageYOffset > 400){
      toTop.classList.add('show');
    } else {
      toTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', toggleToTop, {passive:true});
  toggleToTop();
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

})();
