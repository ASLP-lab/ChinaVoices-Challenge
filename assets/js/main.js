/**
* Template Name: Knight - v4.9.0
* Template URL: https://bootstrapmade.com/knight-free-bootstrap-theme/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 200
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let header = select('#header')
    let offset = header.offsetHeight

    if (!header.classList.contains('header-scrolled')) {
      offset -= 16
    }

    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos - offset,
      behavior: 'smooth'
    })
  }

  /**
   * Header fixed top on scroll
   */
  let selectHeader = select('#header')
  if (selectHeader) {
    let headerOffset = selectHeader.offsetTop
    let nextElement = selectHeader.nextElementSibling
    const headerFixed = () => {
      if ((headerOffset - window.scrollY) <= 0) {
        selectHeader.classList.add('fixed-top')
        nextElement.classList.add('scrolled-offset')
      } else {
        selectHeader.classList.remove('fixed-top')
        nextElement.classList.remove('scrolled-offset')
      }
    }
    window.addEventListener('load', headerFixed)
    onscroll(document, headerFixed)
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('#navbar').classList.toggle('navbar-mobile')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Mobile nav dropdowns activate
   */
  on('click', '.navbar .dropdown > a', function(e) {
    if (select('#navbar').classList.contains('navbar-mobile')) {
      e.preventDefault()
      this.nextElementSibling.classList.toggle('dropdown-active')
    }
  }, true)

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let navbar = select('#navbar')
      if (navbar.classList.contains('navbar-mobile')) {
        navbar.classList.remove('navbar-mobile')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Close mobile navbar when opening Rules modal
   */
  on('click', '#navbar .rulesBtn[data-bs-target="#staticBackdrop"]', function() {
    let navbar = select('#navbar')
    if (navbar && navbar.classList.contains('navbar-mobile')) {
      navbar.classList.remove('navbar-mobile')
      let navbarToggle = select('.mobile-nav-toggle')
      if (navbarToggle) {
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Final leaderboards
   */
  const leaderboardData = {
    'restricted-dialect': {
      title: '“限定数据方案” — 中文多方言种类识别',
      description: '最终正式排行榜。名次以隐藏评测集复核成绩为准，其他队伍按公开评测集成绩列示。',
      columns: [
        { key: 'rank', label: '排名' },
        { key: 'team', label: '报名队伍名称', className: 'leaderboard-team' },
        { key: 'participant', label: '排行榜参赛名称', className: 'leaderboard-participant' },
        { key: 'publicScore', label: '公开评测集 ACC（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'hiddenScore', label: '隐藏评测集 ACC（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'report', label: '是否提交系统报告', type: 'status' },
        { key: 'docker', label: '是否提交 Docker', type: 'status' },
        { key: 'note', label: '备注', type: 'note', className: 'leaderboard-note-column' }
      ],
      rows: [
        { rank: '', team: 'Kyoto–Tsinghua Team', participant: 'ichi_wang', publicScore: '83.534715', hiddenScore: '', report: true, docker: true, note: '方案不符合规则' },
        { rank: '1', team: 'scy919', participant: 'scy919', publicScore: '83.192229', hiddenScore: '79.75197', report: true, docker: true },
        { rank: '2', team: 'Optima', participant: 'whuwhuwhu', publicScore: '78.470615', hiddenScore: '73.083734', report: true, docker: true },
        { rank: '', team: 'USTC-U2Lab', participant: 'U2-ASR', publicScore: '77.396981', hiddenScore: '', report: false, docker: false },
        { rank: '', team: '科研，最恨验证', participant: 'tencent_asr', publicScore: '73.884975', hiddenScore: '', report: true, docker: true, note: '方案不符合规则' },
        { rank: '3', team: 'zenava_omni_lab', participant: 'lizongye', publicScore: '73.415813', hiddenScore: '69.53861', report: true, docker: true },
        { rank: '', team: 'JUST-AISPEECH', participant: 'justspeech', publicScore: '68.379981', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '潮声潮语实验室', participant: 'chaolab', publicScore: '68.112736', hiddenScore: '', report: true, docker: null, note: '方案不符合规则' },
        { rank: '', team: '4pd', participant: 'zhitao', publicScore: '67.564942', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '活泛队', participant: 'xujr2026', publicScore: '67.500279', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'voxmindlabs', participant: 'voxmindlabs', publicScore: '65.944848', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'Begonia Creek', participant: 'Begonia Creek', publicScore: '65.438814', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '龙马精神', participant: 'dragon_horse', publicScore: '63.461304', hiddenScore: '', report: false, docker: null },
        { rank: '', team: 'kairot', participant: 'kairot_z', publicScore: '56.534182', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'Mlslabs', participant: 'mlslabs', publicScore: '56.126871', hiddenScore: '', report: true, docker: null },
        { rank: '', team: '赛事基线系统', participant: 'yjliao', publicScore: '53.618929', hiddenScore: '', report: null, docker: null },
        { rank: '', team: 'Dialect is all you need', participant: 'shenxudong', publicScore: '52.769298', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '南腔北调', participant: '南腔北调', publicScore: '31.170621', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'hzasr', participant: 'hzasr', publicScore: '15.035468', hiddenScore: '', report: false, docker: null }
      ]
    },
    'restricted-asr': {
      title: '“限定数据方案” — 中文多方言语音识别',
      description: '最终正式排行榜。名次以隐藏评测集复核成绩为准，其他队伍按公开评测集成绩列示。',
      columns: [
        { key: 'rank', label: '排名' },
        { key: 'team', label: '队伍名称', className: 'leaderboard-team' },
        { key: 'participant', label: '排行榜参赛名称', className: 'leaderboard-participant' },
        { key: 'publicScore', label: '公开评测集 CER（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'hiddenScore', label: '隐藏评测集 CER（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'report', label: '是否提交系统报告', type: 'status' },
        { key: 'docker', label: '是否提交 Docker', type: 'status' },
        { key: 'note', label: '备注', type: 'note', className: 'leaderboard-note-column' }
      ],
      rows: [
        { rank: '', team: 'USTC-U2Lab', participant: 'U2-ASR', publicScore: '9.23544', hiddenScore: '', report: false, docker: false },
        { rank: '1', team: 'TeleASR', participant: 'TeleASR', publicScore: '11.080523', hiddenScore: '10.699374', report: true, docker: true },
        { rank: '2', team: 'Mlslabs', participant: 'mlslabs', publicScore: '11.214625', hiddenScore: '11.174941', report: true, docker: true },
        { rank: '3', team: 'Kyoto–Tsinghua Team', participant: 'ichi_wang', publicScore: '11.746505', hiddenScore: '11.677709', report: true, docker: true },
        { rank: '', team: '4pd', participant: 'zhitao', publicScore: '13.423178', hiddenScore: '', report: true, docker: true },
        { rank: '', team: '科研，最恨验证', participant: 'tencent_asr', publicScore: '13.479388', hiddenScore: '', report: true, docker: null },
        { rank: '', team: '赛博科技', participant: '赛博科技', publicScore: '13.916471', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'Starfire', participant: 'lesxgb', publicScore: '14.381274', hiddenScore: '', report: false, docker: null },
        { rank: '', team: 'Optima', participant: 'whuwhuwhu', publicScore: '14.49406', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'Panda', participant: 'pandayang', publicScore: '14.722762', hiddenScore: '', report: false, docker: null },
        { rank: '', team: 'hzasr', participant: 'hzasr', publicScore: '14.753304', hiddenScore: '', report: false, docker: null },
        { rank: '', team: 'Magic', participant: 'zuocx_honor', publicScore: '15.196126', hiddenScore: '', report: false, docker: null },
        { rank: '', team: 'voxmindlabs', participant: 'voxmindlabs', publicScore: '15.669721', hiddenScore: '', report: true, docker: null },
        { rank: '', team: 'satlab', participant: 'thusatlab2', publicScore: '16.175734', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '方言识别小分队', participant: 'nisseslab', publicScore: '16.363196', hiddenScore: '', report: true, docker: null },
        { rank: '', team: '龙马精神', participant: 'dragon_horse', publicScore: '17.071078', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '没钱scaling', participant: 'ancient_asr', publicScore: '17.106846', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '潮声潮语实验室', participant: 'chaolab', publicScore: '17.904365', hiddenScore: '', report: true, docker: null, note: '方案不符合规则' },
        { rank: '', team: '赛事基线系统', participant: 'yjliao', publicScore: '18.098624', hiddenScore: '', report: null, docker: null },
        { rank: '', team: '活泛队', participant: 'xujr2026', publicScore: '18.182731', hiddenScore: '', report: true, docker: null },
        { rank: '', team: '新译科技象胥团队', participant: 'zhy1989', publicScore: '22.648186', hiddenScore: '', report: false, docker: null },
        { rank: '', team: '南腔北调', participant: '南腔北调', publicScore: '28.578373', hiddenScore: '', report: true, docker: null }
      ]
    },
    'open-dialect': {
      title: '“开放数据方案” — 中文多方言种类识别',
      description: '该榜单用于展示不同数据条件下的系统性能，仅作为展示参考，不作为论文邀请与正式评奖依据。',
      columns: [
        { key: 'team', label: '队伍名称', className: 'leaderboard-team' },
        { key: 'participant', label: '排行榜参赛名称', className: 'leaderboard-participant' },
        { key: 'publicScore', label: '公开评测集 ACC（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'report', label: '是否提交系统报告', type: 'status' },
        { key: 'note', label: '备注', type: 'note', className: 'leaderboard-note-column' }
      ],
      rows: [
        { team: 'Optima', participant: 'whuwhuwhu', publicScore: '80.64831', report: true, note: '' },
        { team: 'scy919', participant: 'scy919', publicScore: '80.025526', report: true, note: '' },
        { team: '科研，最恨验证', participant: 'tencent_asr', publicScore: '73.773047', report: true, note: '方案不符合规则' },
        { team: 'zenava_omni_lab', participant: 'lizongye', publicScore: '73.415813', report: true, note: '' },
        { team: 'JUST-AISPEECH', participant: 'justspeech', publicScore: '68.237748', report: false, note: '' },
        { team: '潮声潮语实验室', participant: 'chaolab', publicScore: '67.947299', report: true, note: '方案不符合规则' },
        { team: 'voxmindlabs', participant: 'voxmindlabs', publicScore: '65.944848', report: true, note: '' },
        { team: '赛事基线系统', participant: 'yjliao', publicScore: '53.618929', report: null, note: '' }
      ]
    },
    'open-asr': {
      title: '“开放数据方案” — 中文多方言语音识别',
      description: '该榜单用于展示不同数据条件下的系统性能，仅作为展示参考，不作为论文邀请与正式评奖依据。',
      columns: [
        { key: 'team', label: '队伍名称', className: 'leaderboard-team' },
        { key: 'participant', label: '排行榜参赛名称', className: 'leaderboard-participant' },
        { key: 'publicScore', label: '公开评测集 CER（%）', className: 'leaderboard-metric', type: 'metric' },
        { key: 'report', label: '是否提交系统报告', type: 'status' },
        { key: 'note', label: '备注', type: 'note', className: 'leaderboard-note-column' }
      ],
      rows: [
        { team: 'TeleASR', participant: 'TeleASR', publicScore: '7.417809', report: true, note: '' },
        { team: 'USTC-U2Lab', participant: 'U2-ASR', publicScore: '7.453247', report: true, note: '' },
        { team: 'joyjoy', participant: 'Fengrun Zhang', publicScore: '11.275853', report: false, note: '' },
        { team: '科研，最恨验证', participant: 'tencent_asr', publicScore: '14.378277', report: true, note: '' },
        { team: 'Optima', participant: 'whuwhuwhu', publicScore: '14.500149', report: true, note: '' },
        { team: 'voxmindlabs', participant: 'voxmindlabs', publicScore: '15.681734', report: true, note: '' },
        { team: '没钱scaling', participant: 'ancient_asr', publicScore: '16.825445', report: false, note: '' },
        { team: '潮声潮语实验室', participant: 'chaolab', publicScore: '17.995842', report: true, note: '方案不符合规则' },
        { team: '赛事基线系统', participant: 'yjliao', publicScore: '18.098624', report: null, note: '' }
      ]
    }
  };

  const escapeLeaderboardValue = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

  const renderLeaderboardCell = (value, column) => {
    if (value === null || value === undefined || value === '') {
      return '';
    }

    if (column.type === 'status') {
      const submitted = value === true;
      const label = submitted ? '已提交' : '未提交';
      const symbol = submitted ? '✓' : '✕';
      const statusClass = submitted ? 'leaderboard-status--yes' : 'leaderboard-status--no';
      return `<span class="leaderboard-status ${statusClass}" role="img" aria-label="${label}" title="${label}">${symbol}</span>`;
    }

    if (column.type === 'note') {
      return `<span class="leaderboard-note">${escapeLeaderboardValue(value)}</span>`;
    }

    if (column.type === 'metric') {
      const numericValue = Number(value);
      return Number.isFinite(numericValue) ? numericValue.toFixed(3) : escapeLeaderboardValue(value);
    }

    return escapeLeaderboardValue(value);
  };

  document.addEventListener('DOMContentLoaded', () => {
    const modal = select('#leaderboardModal');
    const title = select('#leaderboardModalLabel');
    const description = select('#leaderboardModalDescription');
    const caption = select('#leaderboardTableCaption');
    const tableHead = select('#leaderboardTableHead');
    const tableBody = select('#leaderboardTableBody');

    if (!modal || !title || !description || !caption || !tableHead || !tableBody) {
      return;
    }

    modal.addEventListener('show.bs.modal', (event) => {
      const trigger = event.relatedTarget;
      const key = trigger ? trigger.getAttribute('data-leaderboard-key') : '';
      const leaderboard = leaderboardData[key];

      if (!leaderboard) {
        return;
      }

      title.textContent = leaderboard.title;
      description.textContent = leaderboard.description;
      caption.textContent = leaderboard.title;
      tableHead.innerHTML = `<tr>${leaderboard.columns.map((column) =>
        `<th scope="col" class="${column.className || ''}">${escapeLeaderboardValue(column.label)}</th>`
      ).join('')}</tr>`;
      tableBody.innerHTML = leaderboard.rows.map((row) =>
        `<tr>${leaderboard.columns.map((column) =>
          `<td class="${column.className || ''}" data-label="${escapeLeaderboardValue(column.label)}">${renderLeaderboardCell(row[column.key], column)}</td>`
        ).join('')}</tr>`
      ).join('');
    });
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    })
  });
   
})()
