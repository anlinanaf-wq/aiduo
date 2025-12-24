// 响应式菜单切换与平滑滚动
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('siteNav');
  const btn = document.getElementById('navToggle');

  if (btn && nav) {
    btn.addEventListener('click', () => {
      nav.classList.toggle('show');
      // 简单切换 aria
      const expanded = nav.classList.contains('show');
      btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  // 平滑滚动（现代浏览器）
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // 收起移动端菜单
        if (nav && nav.classList.contains('show')) nav.classList.remove('show');
      }
    });
  });
});