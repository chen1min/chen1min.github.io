
(function(){
  "use strict";

  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');
  navToggle.addEventListener('click', function(){
    var isOpen = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  primaryNav.addEventListener('click', function(e){
    var target = e.target;
    if(target && target.tagName === 'A' && window.innerWidth < 900){
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* 点赞 */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var baseLikes = 128;
  var liked = false;
  likeBtn.addEventListener('click', function(){
    liked = !liked;
    likeCount.textContent = liked ? baseLikes + 1 : baseLikes;
    likeBtn.classList.toggle('active', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    showToast(liked ? '已点赞，感谢支持' : '已取消点赞');
  });

  /* 收藏切换 */
  var favBtn = document.getElementById('favBtn');
  var favText = document.getElementById('favText');
  var faved = false;
  favBtn.addEventListener('click', function(){
    faved = !faved;
    favText.textContent = faved ? '已收藏' : '收藏';
    favBtn.classList.toggle('active', faved);
    favBtn.setAttribute('aria-pressed', faved ? 'true' : 'false');
    showToast(faved ? '已加入收藏' : '已取消收藏');
  });

  /* 复制链接 */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    var done = function(){ showToast('页面链接已复制'); };
    var fail = function(){ showToast('复制失败，请手动复制地址栏链接'); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done).catch(fail);
    } else {
      try{
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly','');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? done() : fail();
      }catch(err){ fail(); }
    }
  });

  /* 原料档案筛选 */
  var searchInput = document.getElementById('searchInput');
  var zoneSelect = document.getElementById('zoneSelect');
  var archiveList = document.getElementById('archiveList');
  var filterStatus = document.getElementById('filterStatus');
  var noResult = document.getElementById('noResult');
  var items = Array.prototype.slice.call(document.querySelectorAll('.archive'));

  function applyFilter(){
    var keyword = (searchInput.value || '').trim().toLowerCase();
    var zone = zoneSelect.value;
    var visible = 0;
    items.forEach(function(item){
      var text = (item.textContent + ' ' + (item.getAttribute('data-key') || '')).toLowerCase();
      var zoneOk = (zone === 'all') || (item.getAttribute('data-zone') === zone);
      var keyOk = (!keyword) || (text.indexOf(keyword) !== -1);
      var show = zoneOk && keyOk;
      item.style.display = show ? '' : 'none';
      if(show){ visible++; }
    });
    filterStatus.textContent = '共 ' + items.length + ' 条原料档案，当前显示 ' + visible + ' 条。';
    noResult.classList.toggle('show', visible === 0);
  }

  searchInput.addEventListener('input', applyFilter);
  zoneSelect.addEventListener('change', applyFilter);

  /* FAQ 展开折叠 */
  var faqButtons = Array.prototype.slice.call(document.querySelectorAll('.faq-q'));
  faqButtons.forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.faq-item');
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  function checkScroll(){
    if(window.scrollY > 360){ toTop.classList.add('show'); }
    else { toTop.classList.remove('show'); }
  }
  window.addEventListener('scroll', checkScroll, {passive:true});
  checkScroll();
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

  /* 键盘可达性：ESC 关闭移动导航 */
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && primaryNav.classList.contains('open')){
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.focus();
    }
  });
})();
