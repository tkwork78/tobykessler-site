/* Site script: justified image grid + lightbox (Portfolio design system), and page rendering from content.js.
   You shouldn't need to edit this file — change js/content.js instead. */
(function () {
  var S = window.SITE || {};

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function ratioOf(it) { return it.width > 0 && it.height > 0 ? it.width / it.height : 1.5; }
  function tileRatio(it) { return ratioOf(it); }   // images are never cropped
  function arrow(dir) {
    var d = dir === 'left' ? 'M15 5 L8 12 L15 19 M8 12 H21' : 'M9 5 L16 12 L9 19 M16 12 H3';
    var w = document.createElement('span');
    w.innerHTML = '<svg class="pf-icon" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/></svg>';
    return w.firstChild;
  }
  function caption(it, cls) {
    if (!it.title && !it.meta) return null;
    return el('figcaption', { class: 'pf-cap' + (cls ? ' ' + cls : '') }, [
      it.title ? el('p', { class: 'pf-cap-title', text: it.title }) : null,
      it.meta ? el('p', { class: 'pf-cap-meta', text: it.meta }) : null
    ]);
  }

  /* ---------- Lightbox (one shared viewer) ---------- */
  var LB = (function () {
    var root, img, figure, prevBtn, nextBtn, closeBtn, items = [], index = 0, opener = null, tx = null;
    function build() {
      closeBtn = el('button', { type: 'button', class: 'pf-lb-btn', text: 'Close' });
      prevBtn = el('button', { type: 'button', class: 'pf-lb-btn pf-lb-nav pf-lb-prev', 'aria-label': 'Previous image' }, [arrow('left')]);
      nextBtn = el('button', { type: 'button', class: 'pf-lb-btn pf-lb-nav pf-lb-next', 'aria-label': 'Next image' }, [arrow('right')]);
      figure = el('figure', { class: 'pf-lb-figure' });
      root = el('div', { class: 'pf-lb', role: 'dialog', 'aria-modal': 'true', hidden: '' }, [
        el('div', { class: 'pf-lb-bar' }, [closeBtn]),
        el('div', { class: 'pf-lb-stage' }, [prevBtn, figure, nextBtn])
      ]);
      document.body.appendChild(root);
      closeBtn.onclick = close;
      prevBtn.onclick = function () { go(-1); };
      nextBtn.onclick = function () { go(1); };
      root.addEventListener('touchstart', function (e) { var t = e.touches[0]; tx = { x: t.clientX, y: t.clientY }; }, { passive: true });
      root.addEventListener('touchend', function (e) {
        if (!tx) return; var t = e.changedTouches[0], dx = t.clientX - tx.x, dy = t.clientY - tx.y; tx = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      });
      document.addEventListener('keydown', function (e) {
        if (root.hidden) return;
        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        else if (e.key === 'Tab') {
          var f = [closeBtn, prevBtn, nextBtn].filter(function (b) { return !b.hidden; });
          var i = f.indexOf(document.activeElement);
          e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
      });
    }
    function render() {
      var it = items[index];
      figure.innerHTML = '';
      figure.className = 'pf-lb-figure';
      figure.scrollTop = 0;
      img = el('img', { class: 'pf-lb-img' + (it.zoom ? ' is-zoomable' : ''), src: it.full || it.src, alt: it.alt || it.title || '' });
      if (it.zoom) img.addEventListener('click', function (e) { toggleZoom(e); });
      figure.appendChild(img);
      var c = caption(it, 'pf-lb-cap'); if (c) { c.setAttribute('aria-live', 'polite'); figure.appendChild(c); }
      root.setAttribute('aria-label', it.title || 'Image viewer');
      prevBtn.hidden = nextBtn.hidden = items.length < 2;
      [index - 1, index + 1].forEach(function (k) { var n = items[(k + items.length) % items.length]; if (n) { var p = new Image(); p.src = n.full || n.src; } });
    }
    // Zoomable images (emails): click to see full width and scroll; click again to fit.
    function toggleZoom(e) {
      var r = img.getBoundingClientRect(), fy = (e.clientY - r.top) / r.height;
      var zoomed = figure.classList.toggle('is-zoomed');
      if (zoomed) figure.scrollTop = Math.max(0, fy * img.offsetHeight - (e.clientY - figure.getBoundingClientRect().top));
      else figure.scrollTop = 0;
    }
    function go(d) { if (items.length < 2) return; index = (index + d + items.length) % items.length; render(); }
    function open(list, i, from) {
      if (!root) build();
      items = list; index = i; opener = from || null;
      render(); root.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      closeBtn.focus();
    }
    function close() {
      root.hidden = true; document.documentElement.style.overflow = '';
      if (opener) opener.focus();
    }
    return { open: open };
  })();

  /* ---------- Justified image grid ---------- */
  function grid(items, opts) {
    opts = opts || {};
    var columns = opts.columns || 3, gap = 16, rowGap = 24, maxRows = opts.maxRows || 0;
    var host = el('div', { class: 'pf-grid' });
    host.style.rowGap = rowGap + 'px';
    var lastW = -1;
    function layout() {
      var W = host.clientWidth; if (!W || W === lastW) return; lastW = W;
      var cols = W < 560 ? 1 : W < 900 ? Math.min(2, columns) : columns;
      var list = maxRows ? items.slice(0, cols * maxRows) : items;
      host.innerHTML = '';
      var total = 0, count = 0;
      for (var i = 0; i < list.length; i += cols) {
        var chunk = list.slice(i, i + cols), sum = 0;
        chunk.forEach(function (it) { sum += tileRatio(it); });
        var h = (W - gap * (chunk.length - 1)) / sum;
        // Home rows: one shared height for every row; tiles share the width by shape and are trimmed to fit
        var fitW = 0;
        var wholeW = 0, restSum = sum;   // items marked whole keep their full shape; the others share what is left
        if (opts.sameHeight) {
          h = cols === 1 ? W * 0.75 : Math.round(W * 0.28);
          if (!opts.ratio && cols > 1) chunk.forEach(function (it) { if (it.whole) { wholeW += tileRatio(it) * h; restSum -= tileRatio(it); } });
          fitW = (W - gap * (chunk.length - 1) - wholeW) / (opts.ratio ? opts.ratio * chunk.length : restSum);
        }
        else if (opts.ratio) h = (W - gap * (cols - 1)) / cols / opts.ratio;
        if (opts.scale) {   // shorter row; tiles widen to fill the width and are trimmed from the top down
          h *= opts.scale;
          fitW = (W - gap * (chunk.length - 1)) / sum;
        }
        else if (chunk.length < cols) h = Math.min(h, count ? total / count : (W - gap * (cols - 1)) / cols / (sum / chunk.length));
        total += h; count++;
        var row = el('div', { class: 'pf-row' }); row.style.columnGap = gap + 'px';
        chunk.forEach(function (it, j) {
          var idx = i + j;
          // Previews link into their project; full grids open the lightbox.
          var b = el(opts.href ? 'a' : 'button', opts.href
            ? { class: 'pf-tile-btn is-link', href: opts.href }
            : { type: 'button', class: 'pf-tile-btn', 'aria-label': 'Open ' + (it.title || 'image ' + (idx + 1)) }, [
            el('img', { class: 'pf-tile-img', src: it.src, alt: it.alt || it.title || '', loading: 'lazy', width: Math.round((opts.ratio || tileRatio(it)) * h), height: Math.round(h) })
          ]);
          b.querySelector('img').style.height = h + 'px';
          if (!opts.href) b.onclick = function () { LB.open(items, idx, b); };
          var fig = el('figure', { class: 'pf-tile' }, [b, caption(it)]);
          fig.style.width = (fitW && !(wholeW && it.whole) ? (opts.ratio || tileRatio(it)) * fitW : (opts.ratio || tileRatio(it)) * h) + 'px';
          if ((opts.ratio || fitW) && (it.anchor || opts.anchor)) b.querySelector('img').style.objectPosition = it.anchor || opts.anchor;
          if (opts.contain) b.querySelector('img').style.objectFit = 'contain';   // shrink to fit the box, never trim
          row.appendChild(fig);
        });
        host.appendChild(row);
      }
    }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(layout).observe(host);
    else window.addEventListener('resize', layout);
    requestAnimationFrame(layout);
    return host;
  }

  /* ---------- Page rendering ---------- */
  function sectionHead(label, title, summary, link, titleHref) {
    return el('div', { class: 'section-head' }, [
      el('div', { class: 'text' }, [
        label ? el('p', { class: 'label', text: label }) : null,
        titleHref ? el('h2', { class: 'headline' }, [el('a', { href: titleHref, text: title })]) : el('h2', { class: 'headline', text: title }),
        summary ? el('p', { class: 'summary', text: summary }) : null
      ]),
      link ? el('a', { class: 'more', href: link.href }, [document.createTextNode(link.text + ' '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })]) : null
    ]);
  }

  // Text-only entries: links with the ↗ arrow instead of images.
  function noteOf(c, onHome) {
    return el('div', { class: 'work-note' }, [
      el('ul', { class: 'work-links' }, (c.links || []).filter(function (l) { return !(onHome && l.notOnHome); }).map(function (l) {
        var ext = /^https?:/.test(l.href);
        return el('li', {}, [el('a', ext ? { href: l.href, target: '_blank', rel: 'noopener' } : { href: l.href },
          [document.createTextNode(l.text + ' '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])]);
      }))
    ]);
  }
  function itemsOf(c) {
    return c.items || (c.sections || []).reduce(function (all, s) { return all.concat(s.items || []); }, []);
  }
  // Preview rows skip email sections (too tall for a row) and any section marked preview: false.
  function previewOf(c) {
    return c.items || itemsOf({ sections: (c.sections || []).filter(function (s) { return !s.full && s.preview !== false; }) });
  }
  // Home preview: the usual preview plus any photos picked in homePhotos.
  function homePreviewOf(c) {
    if (c.booklet) return c.booklet.pages.slice(0, 4).map(function (src, i) {
      return { src: src, width: c.booklet.width, height: c.booklet.height, alt: (c.booklet.title || c.company) + ', page ' + (i + 1) };
    });
    if (c.homePreview) {
      var all = itemsOf(c), vids = (c.sections || []).reduce(function (v, s) { return v.concat(s.videos || []); }, []);
      return c.homePreview.reduce(function (out, p) {
        if (p.video) vids.filter(function (v) { return v.title === p.video; }).forEach(function (v) {
          out.push({ src: p.image || v.poster, width: p.width || v.width, height: p.height || v.height, title: p.title || v.title, meta: 'Video', anchor: p.anchor });
        });
        if (p.src) out = out.concat(pickPhotos(all, [p.src]).map(function (it) { return Object.assign({}, it, { anchor: p.anchor, whole: p.whole }, p.title ? { title: p.title, meta: p.meta } : {}); }));
        if (p.blog) (c.blog || []).filter(function (b) { return b.image; }).slice(0, p.blog).forEach(function (b) {
          out.push({ src: b.image, width: 3, height: 2, title: b.title, meta: 'Blog Post' });   // blog covers are 3:2
        });
        return out;
      }, []);
    }
    return previewOf(c).concat(pickPhotos(itemsOf(c), c.homePhotos) || []);
  }
  function pickPhotos(all, srcs) {
    return srcs && srcs.map(function (src) { return all.filter(function (it) { return it.src === src; })[0]; }).filter(Boolean);
  }
  // Booklet: the cover on the right on its own, then two-page spreads whose pages turn like a book.
  // Narrow screens show one page at a time. Round ← → buttons sit outside the pages.
  function booklet(b) {
    var pages = b.pages, ratio = b.width / b.height, at = 0, busy = false;
    var book = el('div', { class: 'book' });
    var count = el('p', { class: 'booklet-count' });
    var prev = el('button', { type: 'button', class: 'booklet-arrow is-prev', 'aria-label': 'Previous page', text: '←' });
    var next = el('button', { type: 'button', class: 'booklet-arrow is-next', 'aria-label': 'Next page', text: '→' });
    var host = el('div', { class: 'booklet', tabindex: '0', 'aria-label': (b.title || 'Booklet') + ', use the arrow keys to turn pages' }, [
      el('div', { class: 'booklet-stage' }, [prev, book, next]), count
    ]);
    function single() { return host.clientWidth < 700; }
    // Views: [cover], [1,2], [3,4], ... as spreads; [0], [1], [2], ... one page at a time
    function views() {
      if (single()) return pages.map(function (p, i) { return [i]; });
      var v = [[null, 0]]; for (var i = 1; i < pages.length; i += 2) v.push([i, i + 1 < pages.length ? i + 1 : null]); return v;
    }
    function viewOf(page) { var v = views(); for (var i = 0; i < v.length; i++) if (v[i].indexOf(page) >= 0) return i; return 0; }
    function page(i) {
      return i === null || i === undefined ? el('div', { class: 'book-page is-blank' })
        : el('img', { class: 'book-page', src: pages[i], alt: (b.title || 'Page') + ', page ' + (i + 1), draggable: 'false' });
    }
    // A closed book (cover only) sits centered; it slides over as it opens so the spread fits.
    function center(view) {
      var x = view.length === 2 && view[0] === null ? -25 : view.length === 2 && view[1] === null ? 25 : 0;
      book.style.transform = x ? 'translateX(' + x + '%)' : '';
    }
    function slots(view) {
      book.innerHTML = '';
      book.classList.toggle('is-single', view.length === 1);
      view.forEach(function (i) { book.appendChild(el('div', { class: 'book-slot' }, [page(i)])); });
    }
    function label() {
      var v = views(), k = viewOf(at), cur = v[k].filter(function (i) { return i !== null; });
      count.textContent = (cur.length === 2 ? 'Pages ' + (cur[0] + 1) + '–' + (cur[1] + 1) : 'Page ' + (cur[0] + 1)) + ' of ' + pages.length;
      prev.disabled = k === 0; next.disabled = k === v.length - 1;
      var n = v[k + 1]; if (n) n.forEach(function (i) { if (i !== null) new Image().src = pages[i]; });   // preload the next spread
    }
    function show() { book.style.aspectRatio = String(single() ? ratio : ratio * 2); var v = views()[viewOf(at)]; slots(v); center(v); label(); }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(d) {
      var v = views(), k = viewOf(at), to = v[k + d];
      if (!to || busy) return;
      var from = v[k];
      at = to.filter(function (i) { return i !== null; })[0];
      if (reduce) { show(); return; }
      busy = true;
      // Underneath: the half that stays plus the half being revealed. On top: a leaf that turns over the spine.
      var spread = from.length === 2, fwd = d > 0;
      var under = spread ? (fwd ? [from[0], to[1]] : [to[0], from[1]]) : to;
      slots(under);
      var leaf = el('div', { class: 'book-leaf' + (spread ? (fwd ? ' from-right' : ' from-left') : ' is-whole') + (fwd ? ' is-fwd' : ' is-back') }, [
        el('div', { class: 'leaf-face leaf-front' }, [page(spread ? (fwd ? from[1] : from[0]) : from[0])]),
        el('div', { class: 'leaf-face leaf-back' }, [page(spread ? (fwd ? to[0] : to[1]) : to[0])])
      ]);
      book.appendChild(leaf);
      label();
      requestAnimationFrame(function () { requestAnimationFrame(function () { leaf.classList.add('is-turned'); center(to); }); });
      setTimeout(function () { busy = false; show(); }, 700);
    }
    prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
    book.onclick = function (e) { var r = book.getBoundingClientRect(); go(e.clientX - r.left < r.width / 2 ? -1 : 1); };
    host.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } });
    var sx = null;
    book.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; });
    var lastSingle = null;
    function relayout() { var sg = single(); if (sg !== lastSingle) { lastSingle = sg; if (!busy) show(); } }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(relayout).observe(host); else window.addEventListener('resize', relayout);
    requestAnimationFrame(relayout);
    return host;
  }
  // Projects in a page's own order: ids listed first, any others after in their usual order.
  function ordered(ids) {
    var list = (S.design || []).slice();
    if (ids) list.sort(function (a, b) {
      var i = ids.indexOf(a.id), j = ids.indexOf(b.id);
      return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    });
    return list;
  }
  function companyHref(c) { return c.page || 'projects.html#' + c.id; }

  function blogSection(posts, summary, label) {
    var head = sectionHead(label || null, 'Blog Posts', summary);
    if (!posts.length) return el('section', { class: 'section', id: 'blog' }, [head, el('p', { class: 'caption', text: 'Links coming soon.' })]);
    var list = el('ul', { class: 'blog-grid' }, posts.map(function (b) {
      var host = ''; try { host = new URL(b.url).hostname.replace(/^www\./, ''); } catch (e) {}
      var thumb = b.image
        ? el('img', { class: 'card-img', src: b.image, alt: '', loading: 'lazy' })
        : el('span', { class: 'card-img card-blank', 'aria-hidden': 'true' });
      return el('li', {}, [el('a', { class: 'card', href: b.url, target: '_blank', rel: 'noopener' }, [
        thumb,
        el('span', { class: 'card-title', text: b.title || b.url }),
        el('span', { class: 'caption', text: b.meta || host })
      ])]);
    }));
    return el('section', { class: 'section', id: 'blog' }, [head, list]);
  }

  function igEmbeds(urls) {
    var box = el('div', { class: 'ig-posts' }, urls.map(function (p) {
      return el('blockquote', { class: 'instagram-media', 'data-instgrm-permalink': p, 'data-instgrm-version': '14' }, [el('a', { href: p, target: '_blank', rel: 'noopener', text: 'View On Instagram' })]);
    }));
    if (!document.querySelector('script[src*="instagram.com/embed.js"]')) {
      var sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.instagram.com/embed.js'; document.body.appendChild(sc);
    }
    return box;
  }

  // A published article featuring Toby's photos: publication, headline, standfirst, credits, a short preview, a link out, then the photos
  function articleSection(a) {
    var head = sectionHead('Published In ' + a.publication, a.title, a.dek, { href: a.url, text: 'Read The Article' });
    var more = head.querySelector('.more'); if (more) { more.target = '_blank'; more.rel = 'noopener'; }
    return el('section', { class: 'section article', id: 'article' }, [head,
      el('p', { class: 'article-credit', text: a.credit }),
      a.excerpt ? el('p', { class: 'article-excerpt', text: a.excerpt }) : null,
      a.images && a.images.length ? grid(a.images, { columns: Math.min(3, a.images.length) }) : null,   // the photos always fill the width
      el('p', { class: 'view-more' }, [el('a', { href: a.url, target: '_blank', rel: 'noopener' }, [document.createTextNode('Read The Full Article On ' + a.publication + ' '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])])
    ]);
  }

  // YouTube videos side by side at 16:9 (privacy-friendly youtube-nocookie player), each with a name and a line under it
  function youtubeGrid(list) {
    return el('div', { class: 'yt-grid' }, list.map(function (v) {
      return el('figure', { class: 'yt-card' }, [
        el('div', { class: 'yt-frame' }, [el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + v.id + '?rel=0', title: v.title || 'Video', loading: 'lazy', allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share', allowfullscreen: '', referrerpolicy: 'strict-origin-when-cross-origin' })]),
        el('figcaption', {}, [v.title ? el('p', { class: 'pf-cap-title', text: v.title }) : null, v.meta ? el('p', { class: 'pf-cap-meta', text: v.meta }) : null])
      ]);
    }));
  }

  // Video cards: name, video (plays inline with controls) and caption. @handles link to Instagram.
  function videoGrid(list) {
    return el('div', { class: 'video-grid' }, list.map(function (v) {
      // Click the video to play; the player controls appear once it starts.
      var video = el('video', { class: 'video-media' + (v.fill ? ' is-fill' : ''), src: v.src, poster: v.poster || '', playsinline: '', preload: 'none', width: v.width, height: v.height, 'aria-label': 'Play video: ' + v.title });
      video.addEventListener('click', function () {
        if (video.controls) return;
        video.controls = true;
        var go = video.play(); if (go && go.catch) go.catch(function () {});
      });
      video.addEventListener('play', function () {   // one video at a time
        document.querySelectorAll('.video-media').forEach(function (o) { if (o !== video) o.pause(); });
      });
      var play = el('span', { class: 'video-play', 'aria-hidden': 'true' });
      video.addEventListener('play', function () { play.hidden = true; video.classList.remove('is-fill'); });   // a filled preview plays uncropped
      var text = el('p', { class: 'video-text' }, (v.caption || '').split(/(@[A-Za-z0-9_.]+)/).map(function (part) {
        return /^@/.test(part)
          ? el('a', { href: 'https://www.instagram.com/' + part.slice(1) + '/', target: '_blank', rel: 'noopener', text: part })
          : document.createTextNode(part);
      }));
      // Captions longer than four lines are trimmed, with Read More / Read Less to open and close them.
      var more = el('button', { type: 'button', class: 'video-more', text: 'Read More', hidden: '' });
      var open = false;
      more.onclick = function () { open = !open; text.classList.toggle('is-clamped', !open); more.textContent = open ? 'Read Less' : 'Read More'; };
      function measure() {
        if (open) return;
        text.classList.add('is-clamped');
        more.hidden = text.scrollHeight <= text.clientHeight + 1;
        if (more.hidden) text.classList.remove('is-clamped');
      }
      requestAnimationFrame(measure);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      window.addEventListener('resize', measure);
      return el('figure', { class: 'video-card' }, [el('div', { class: 'video-frame' }, [video, play]), el('figcaption', {}, [el('p', { class: 'pf-cap-title', text: v.title }), text, more])]);
    }));
  }

  function instagramSection(ig) {
    var url = 'https://www.instagram.com/' + ig.handle + '/';
    var kids = [sectionHead(null, 'Instagram', '@' + ig.handle, { href: url, text: 'View On Instagram' })];
    if (ig.posts && ig.posts.length) {
      kids.push(el('div', { class: 'ig-posts' }, ig.posts.map(function (p) {
        return el('blockquote', { class: 'instagram-media', 'data-instgrm-permalink': p, 'data-instgrm-version': '14' }, [el('a', { href: p, text: 'View this post on Instagram' })]);
      })));
      var sc = document.createElement('script'); sc.async = true; sc.src = 'https://www.instagram.com/embed.js'; document.body.appendChild(sc);
    } else {
      var link = el('a', { class: 'ig-card', href: url, target: '_blank', rel: 'noopener' }, [
        el('span', { class: 'ig-handle', text: '@' + ig.handle }),
        el('span', { class: 'caption', text: 'See the account on Instagram' })
      ]);
      kids.push(link);
    }
    return el('section', { class: 'section', id: 'instagram' }, kids);
  }

  // Home Featured Projects row: video posters from a section, picked photos, or blog covers
  function featuredRow(f) {
    var all = (S.design || []).concat([{ items: itemsOf(S.photography || {}) }]);
    if (f.videos) {
      var vids = [];
      (S.design || []).forEach(function (c) { (c.sections || []).forEach(function (s) { if (s.id === f.videos) vids = vids.concat(s.videos || []); }); });
      return vids.map(function (v) { return { src: v.preview || v.poster, width: v.preview ? 3 : 9, height: v.preview ? 4 : 16, title: v.title, meta: 'Video', anchor: f.anchor }; });
    }
    if (f.photos) {
      var items = all.reduce(function (out, c) { return out.concat(itemsOf(c)); }, []);
      return pickPhotos(items, f.photos).map(function (it) { return Object.assign({}, it); });
    }
    if (f.blog) {
      var posts = (S.design || []).reduce(function (out, c) { return out.concat(c.blog || []); }, []);
      return posts.filter(function (b) { return b.image; }).slice(0, f.blog).map(function (b) { return { src: b.image, width: 3, height: 2, title: b.title, meta: 'Blog Post' }; });
    }
    return [];
  }

  var renderers = {
    home: function (mount) {
      // Only the projects named in homeOrder (Triton), then Featured Projects
      ordered(S.homeOrder).filter(function (c) { return (S.homeOrder || []).indexOf(c.id) >= 0; }).forEach(function (c) {
        mount.appendChild(el('section', { class: 'section', id: c.id }, [
          sectionHead(c.homeLabel || c.tags || 'Design', c.homeTitle || c.company, c.summaryOnPageOnly ? null : c.summary, c.links ? null : { href: companyHref(c), text: 'View Project' }, c.links ? null : companyHref(c)),
          c.links ? noteOf(c, true) : (function (row) { return grid(row, { maxRows: 1, columns: Math.min(4, Math.max(3, row.length)), ratio: c.homeRatio, sameHeight: true, contain: c.homeContain, href: companyHref(c) }); })(homePreviewOf(c))
        ]));
        // Photography sits right after TF Cornerstone
        if (c.id === 'tf-cornerstone' && S.photography) mount.appendChild(el('section', { class: 'section', id: 'photography' }, [
          sectionHead(null, 'Photography', S.photography.summary, { href: 'photography.html', text: 'View Project' }, 'photography.html'),
          grid(pickPhotos(itemsOf(S.photography), S.photography.homePhotos) || itemsOf(S.photography), { maxRows: 1, columns: Math.min(4, Math.max(3, (S.photography.homePhotos || []).length)), sameHeight: true, href: 'photography.html' })
        ]));
      });
      if (S.featured && S.featured.length) {
        mount.appendChild(el('h2', { class: 'group-title', id: 'featured', text: 'Featured Projects' }));
        S.featured.forEach(function (f) {
          var row = featuredRow(f);
          mount.appendChild(el('section', { class: 'section', id: 'featured-' + (f.videos || f.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')) }, [
            sectionHead(f.label || null, f.title, f.summary || null, { href: f.href, text: 'View Project' }, f.href),
            grid(row, { maxRows: 1, columns: Math.min(5, Math.max(3, row.length)), ratio: f.videos ? 3 / 4 : null, sameHeight: true, href: f.href })
          ]));
        });
      }
    },
    // Design page: subcategories (Web, Print, Logos...), each with its projects (designGroups in content.js)
    design: function (mount) {
      var sub = document.querySelector('[data-subnav]');
      var byId = {}; (S.design || []).forEach(function (c) { byId[c.id] = c; });
      (S.designGroups || []).forEach(function (g) {
        var gid = 'design-' + g.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        if (sub) sub.appendChild(el('a', { href: '#' + gid, text: g.title }));
        mount.appendChild(el('h2', { class: 'group-title', id: gid, text: g.title }));
        g.ids.map(function (id) { return byId[id]; }).filter(Boolean).forEach(function (c) {
          var same = g.ids.length === 1 && c.company === g.title;   // e.g. Logos under Logos: no second heading
          var row = c.page
            ? grid(c.booklet ? homePreviewOf(c) : pickPhotos(itemsOf(c), c.designPreview) || previewOf(c), { maxRows: 1, scale: c.designScale, anchor: 'top', href: c.page })
            : c.links ? noteOf(c) : c.booklet ? booklet(c.booklet) : grid(c.items);
          var head = same
            ? (c.summary ? el('div', { class: 'section-head' }, [el('div', { class: 'text' }, [el('p', { class: 'summary', text: c.summary })])]) : null)
            : sectionHead('Design / ' + g.title, c.company, c.summaryOnPageOnly ? null : c.summary, c.page && c.designLink !== false ? { href: c.page, text: 'View Project' } : null, c.page || null);
          mount.appendChild(el('section', { class: 'section' + (same ? ' is-group-only' : ''), id: c.id }, [head, row]));
        });
      });
    },
    // Video page: projects pulled from a client's sections (they stay on the client page too)
    video: function (mount) {
      var V = S.video || {}, sub = document.querySelector('[data-subnav]');
      (V.projects || []).forEach(function (p) {
        var s = null, client = null;
        (S.design || []).forEach(function (c) { (c.sections || []).forEach(function (x) { if (x.id === p.section) { s = x; client = c; } }); });
        if (!s) return;
        if (sub) sub.appendChild(el('a', { href: '#' + s.id, text: p.title || s.title }));
        mount.appendChild(el('section', { class: 'section', id: s.id }, [
          sectionHead('Video', p.title || s.title, p.summary || s.summary || null, client.page ? { href: client.page, text: 'View ' + client.company } : null),
          s.youtube ? youtubeGrid(s.youtube) : s.videos ? videoGrid(s.videos) : null,
          s.credits ? el('p', { class: 'credits', text: s.credits }) : null
        ]));
      });
      if (sub && sub.children.length < 2) sub.style.display = 'none';
    },
    // Writing page: blog posts from a client
    writing: function (mount) {
      var W = S.writing || {}, sub = document.querySelector('[data-subnav]');
      (W.projects || []).forEach(function (p) {
        var c = (S.design || []).filter(function (d) { return d.id === p.blog; })[0];
        if (!c || !c.blog) return;
        var sec = blogSection(c.blog, c.blogSummary, 'Writing');
        var h = sec.querySelector('.headline'); if (h && p.title) h.textContent = p.title;
        mount.appendChild(sec);
      });
      if (sub) sub.style.display = 'none';
    },
    company: function (mount) {
      var c = (S.design || []).filter(function (d) { return d.id === mount.getAttribute('data-company'); })[0];
      if (!c) return;
      document.querySelectorAll('[data-company-name]').forEach(function (n) { n.textContent = c.company; });
      document.querySelectorAll('[data-company-summary]').forEach(function (n) { n.textContent = c.summary; });
      var sub = document.querySelector('[data-subnav]');
      (c.sections || []).forEach(function (s) {
        if (s.teaser) {   // a quiet preview row that links to another page: no heading, left out of the section links
          mount.appendChild(el('section', { class: 'section section-teaser', id: s.id }, [
            grid(s.items, { maxRows: 1, columns: s.teaser.columns || 4, href: s.teaser.href }),
            el('p', { class: 'teaser-link' }, [el('a', { class: 'more', href: s.teaser.href }, [document.createTextNode(s.teaser.text + ' '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])])
          ]));
          return;
        }
        if (sub) sub.appendChild(el('a', { href: '#' + s.id, text: s.title }));
        mount.appendChild(el('section', { class: 'section', id: s.id }, [(s.zoom && s.items ? s.items.forEach(function (it) { it.zoom = true; }) : null, sectionHead(s.label === null ? null : (s.label || 'Design Samples'), s.title, s.summary || null, s.more ? { href: s.more, text: 'View More' } : null)),
          s.youtube ? youtubeGrid(s.youtube) : s.videos ? videoGrid(s.videos) : s.embeds ? igEmbeds(s.embeds) : s.show ? grid(s.items.slice(0, s.show), { href: s.more }) : grid(s.items),
          s.more ? el('p', { class: 'view-more' }, [el('a', { href: s.more }, [document.createTextNode('View More '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])]) : null,
          s.credits ? el('p', { class: 'credits', text: s.credits }) : null]));
      });
      if (sub && sub.children.length < 2) sub.style.display = 'none';   // one link alone would just repeat the heading below
      if (!c.sections && (c.booklet || (c.items && c.items.length))) {
        mount.appendChild(el('section', { class: 'section' }, [c.booklet ? booklet(c.booklet) : grid(c.items)]));
      }
      if (c.blog) {
        if (sub) sub.appendChild(el('a', { href: '#blog', text: 'Blog Posts' }));
        mount.appendChild(blogSection(c.blog, c.blogSummary, c.blogLabel));
      }
      if (c.instagram) {
        if (sub) sub.appendChild(el('a', { href: '#instagram', text: 'Instagram' }));
        mount.appendChild(instagramSection(c.instagram));
      }
    },
    photography: function (mount) {
      var sub = document.querySelector('[data-subnav]');
      ((S.photography || {}).sections || []).forEach(function (sec) {
        if (!sec.items && sec.groups) sec.items = sec.groups.reduce(function (all, g) { return all.concat(g.items); }, []);
        if (sub) sub.appendChild(el('a', { href: '#' + sec.id, text: sec.title }));
        mount.appendChild(el('section', { class: 'section', id: sec.id }, [
          sectionHead(null, sec.title, sec.summary, null, sec.page   /* no View Project here: the View More under each row does that (z) */),
          sec.page ? grid(sec.items.slice(0, 6), { href: sec.page }) : grid(sec.items),
          sec.page ? el('p', { class: 'view-more' }, [el('a', { href: sec.page }, [document.createTextNode('View More '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])]) : null
        ]));
      });
    },
    'photo-project': function (mount) {
      function previewOf(g) {   // whole artworks first (details are marked in the alt text), then anything else
        if (!g.wholeFirst) return g.items.slice(0, g.show || 3);
        var whole = g.items.filter(function (it) { return !/detail/i.test(it.alt || ''); });
        return whole.concat(g.items.filter(function (it) { return whole.indexOf(it) < 0; })).slice(0, g.show || 3);
      }
      var sec = ((S.photography || {}).sections || []).filter(function (s) { return s.id === mount.getAttribute('data-project'); })[0];
      if (!sec) return;
      var only = mount.getAttribute('data-group');   // a subpage for one artist or shoot
      if (only) {
        var g = (sec.groups || []).filter(function (x) { return x.id === only; })[0];
        if (!g) return;
        document.querySelectorAll('[data-company-summary]').forEach(function (n) { n.textContent = g.summary || ''; });
        mount.appendChild(el('section', { class: 'section' }, [grid(g.items, { columns: g.columns || 3 })]));
        return;
      }
      document.querySelectorAll('[data-company-summary]').forEach(function (n) { n.textContent = sec.summary || ''; });
      if (sec.gallery && sec.groups) {   // gallery look: rows of photos, each captioned by a light name beside View More, no headings or rules
        mount.appendChild(el('div', { class: 'gallery' }, sec.groups.map(function (g) {
          return el('section', { class: 'gallery-row', id: g.id }, [
            grid(previewOf(g), { columns: g.previewColumns || g.columns || 3, href: g.page }),
            el('p', { class: 'gallery-cap' }, [
              el('a', { class: 'gallery-name', href: g.page, text: g.title }),
              el('a', { class: 'gallery-more', href: g.page }, [document.createTextNode('View More '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])
            ])
          ]);
        })));
      }
      else if (sec.groups) sec.groups.forEach(function (g) {   // one section per artist or shoot; those with their own page show a preview
        var more = g.page ? el('p', { class: 'view-more' }, [el('a', { href: g.page }, [document.createTextNode('View More '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])]) : null;
        mount.appendChild(el('section', { class: 'section', id: g.id }, [
          g.title ? sectionHead(null, g.title, null, g.page ? { href: g.page, text: 'View Project' } : null, g.page) : null,
          g.page ? grid(previewOf(g), { columns: g.previewColumns || g.columns || 3, href: g.page }) : grid(g.items, { columns: g.columns || 3 }),
          more
        ]));
      });
      else mount.appendChild(el('section', { class: 'section' }, [grid(sec.items)]));
      if (sec.article) mount.appendChild(articleSection(sec.article));
    },
    about: function (mount) {
      var A = S.about || {};
      mount.appendChild(el('section', { class: 'section about' }, [
        el('div', { class: 'about-bio' }, (A.bio || []).map(function (t) { return el('p', { class: 'lead', text: t }); }).concat([
          el('p', { class: 'about-cta' }, [el('a', { class: 'back-btn next-btn', href: 'contact.html' }, [document.createTextNode('Get In Touch '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])])
        ]))
      ]));   // Selected Work and Focus lists removed (z 2026-12-16): featured work lives on Home
    },
    contact: function (mount) {
      var rows = [];
      if (S.email) rows.push(['Email', 'mailto:' + S.email, S.email]);
      (S.links || []).forEach(function (l) { rows.push([l.label, l.href, l.text || l.label]); });
      mount.appendChild(el('ul', { class: 'contact-list' }, rows.map(function (r) {
        var a = el('a', { href: r[1] }, [document.createTextNode(r[2] + ' '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })]);
        if (!/^mailto:/.test(r[1])) { a.target = '_blank'; a.rel = 'noopener'; }
        return el('li', {}, [el('span', { class: 'label', text: r[0] }), a]);
      })));
      if (S.email && S.resumeRequest) {
        var m = S.resumeRequest;
        var href = 'mailto:' + S.email + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
        mount.appendChild(el('p', { class: 'resume-request' }, [el('a', { class: 'back-btn', href: href }, [document.createTextNode('Request Resume '), el('span', { class: 'go-arrow', 'aria-hidden': 'true', text: '↗' })])]));
      }
    }
  };

  document.querySelectorAll('[data-render]').forEach(function (m) {
    var r = renderers[m.getAttribute('data-render')]; if (r) r(m);
  });
  // First visit to Home: a white loading screen with a spinner covers the page (class set by an inline script in
  // the head, so nothing flashes), then lifts away once the page and its images have loaded.
  (function () {
    var root = document.documentElement;
    if (!root.classList.contains('first-load')) return;
    try { localStorage.setItem('tk-seen', '1'); } catch (e) {}
    var done = false;
    function reveal() {
      if (done) return; done = true;
      setTimeout(function () {
        root.classList.add('is-revealed');
        setTimeout(function () { document.dispatchEvent(new Event('tk:revealed')); }, 350);
        setTimeout(function () { root.classList.remove('first-load', 'is-revealed'); }, 1000);
      }, Math.max(0, 1200 - performance.now()));        // shown for at least a moment, so it never just flickers
    }
    if (document.readyState === 'complete') reveal(); else window.addEventListener('load', reveal);
    setTimeout(reveal, 6000);                           // never hold the page longer than this on a slow connection
  })();
  document.querySelectorAll('[data-site-intro]').forEach(function (n) {
    if (!S.intro) return;
    var place = S.introPlace, at = place ? S.intro.lastIndexOf(place) : -1;
    if (at < 0) { n.textContent = S.intro; return; }
    // The place spins like a slot reel of copies of itself and lands on the real name.
    var words = [];   // the reel is copies of the place itself, so nothing else can ever be read
    for (var i = 0; i < 15; i++) words.push(place);
    var strip = el('span', { class: 'spin-strip' }, words.map(function (w) { return el('span', { text: w }); }));
    var reel = el('span', { class: 'spin-reel', 'aria-hidden': 'true' }, [strip]);
    n.textContent = '';
    n.appendChild(document.createTextNode(S.intro.slice(0, at)));
    n.appendChild(el('span', { class: 'spin-sr', text: place }));
    n.appendChild(reel);
    n.appendChild(document.createTextNode(S.intro.slice(at + place.length)));
    // The reel is as wide as the real place name; measure again once the web font has loaded,
    // since the fallback font is narrower and would clip the last letter.
    function fit() { var probe = el('span', { text: place }); n.appendChild(probe); reel.style.width = Math.ceil(probe.getBoundingClientRect().width) + 2 + 'px'; n.removeChild(probe); }
    fit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    // Once it lands, swap the reel for plain text so nothing can be clipped.
    function settle() { if (!reel.parentNode) return; n.replaceChild(document.createTextNode(place), reel); n.removeChild(n.querySelector('.spin-sr')); n.normalize(); }
    strip.addEventListener('transitionend', settle);
    var lh = parseFloat(getComputedStyle(n).lineHeight) || 24;
    reel.style.setProperty('--lh', lh + 'px');
    var end = 'translateY(-' + (words.length - 1) * lh + 'px)';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { settle(); return; }
    function spin() {
      setTimeout(settle, 3500);
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        reel.classList.add('is-spinning');
        strip.style.transform = end;
      }); });
    }
    // on a first visit the reel waits until the loading screen lifts
    if (document.documentElement.classList.contains('first-load')) document.addEventListener('tk:revealed', spin, { once: true });
    else spin();
    window.addEventListener('resize', function () {   // keep it lined up if the text size changes
      lh = parseFloat(getComputedStyle(n).lineHeight) || lh;
      reel.style.setProperty('--lh', lh + 'px');
      strip.style.transition = 'none';
      strip.style.transform = 'translateY(-' + (words.length - 1) * lh + 'px)';
    });
  });
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
  // Breadcrumbs at the top of every page but Home: Home / section / this page.
  (function () {
    var intro = document.querySelector('main .page-intro');
    var file = location.pathname.split('/').pop() || 'index.html';
    if (!intro || /^(home|index|404)\.html$/.test(file)) return;
    var here = (document.querySelector('[data-company-name]') || {}).textContent || document.title.split(' — ')[0];
    var trail = [['Home', 'home.html']];
    if (/^projects-/.test(file)) trail.push(['Design', 'projects.html']);
    if (/^photography-/.test(file)) trail.push(['Photography', 'photography.html']);
    if (intro.getAttribute('data-parent')) trail.push(intro.getAttribute('data-parent').split('|'));   // a subpage: its project comes next
    var crumbs = el('nav', { class: 'crumbs', 'aria-label': 'Breadcrumb' });
    trail.forEach(function (t) { crumbs.appendChild(el('a', { href: t[1], text: t[0] })); crumbs.appendChild(el('span', { class: 'crumb-sep', 'aria-hidden': 'true', text: '/' })); });
    crumbs.appendChild(el('span', { 'aria-current': 'page', text: here.trim() }));
    intro.insertBefore(crumbs, intro.firstChild);
  })();

  // Menu: a dark grey pill sits behind the current page and slides to the page clicked before it opens.
  document.querySelectorAll('.site-nav').forEach(function (nav) {
    var cur = nav.querySelector('[aria-current="page"]'); if (!cur) { nav.classList.add('has-pill'); return; }   // e.g. the 404 page: same menu, no current page
    var pill = el('span', { class: 'nav-pill', 'aria-hidden': 'true' }); nav.insertBefore(pill, nav.firstChild);
    function place(a) { pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; pill.style.top = a.offsetTop + 'px'; pill.style.height = a.offsetHeight + 'px'; }
    function settle() { nav.classList.remove('is-moving'); nav.querySelectorAll('a').forEach(function (a) { a.classList.toggle('is-on', a === cur); }); place(cur); }
    nav.classList.add('has-pill'); settle();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    addEventListener('resize', settle);
    addEventListener('pageshow', function (e) { if (e.persisted) settle(); });   // coming back with the browser's back button
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    nav.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || a === cur || still || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      e.preventDefault();
      nav.classList.add('is-moving'); place(a);
      nav.querySelectorAll('a').forEach(function (x) { x.classList.toggle('is-on', x === a); });
      setTimeout(function () { location.href = a.href; }, 320);
    });
  });
  // Every page but Home: header stays pinned to the top, holds for a short scroll down, then fades away; any scroll up brings it back.
  document.querySelectorAll('.site-header:not(.is-home)').forEach(function (h) {
    // Chromium can bend the page through an SVG filter; other browsers keep the clear glass without the bend.
    if (window.chrome && !document.getElementById('lg-refract')) {
      document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="lg-refract" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');
      h.classList.add('lg-refract');
    }
    var last = scrollY, down = 0, ticking = false;
    function update() {
      ticking = false;
      var y = Math.max(0, scrollY), dy = y - last; last = y;
      h.classList.toggle('is-stuck', y > 4);
      if (y < h.offsetHeight) { h.classList.remove('is-hidden'); down = 0; return; }
      if (dy > 0) { down += dy; if (down > 120) h.classList.add('is-hidden'); }
      else if (dy < -6) { down = 0; h.classList.remove('is-hidden'); }
    }
    update();
    addEventListener('pageshow', update);
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    h.addEventListener('focusin', function () { h.classList.remove('is-hidden'); });
  });
  // Home only (z 2026-12-16): once the menu scrolls out of view it collapses into a round glass menu button
  // on the right; clicking it expands the pill out to the left into the full menu, so it is reachable all the way down the page.
  // Phones (z 2026-12-16): every page shows only this menu button, from the top of the page; no menu in the header.
  document.querySelectorAll('.site-header').forEach(function (h) {
    var isHome = h.classList.contains('is-home'), phone = matchMedia('(max-width: 720px)');
    var nav = h.querySelector('.site-nav'); if (!nav) return;
    var links = Array.prototype.map.call(nav.querySelectorAll('a'), function (a) {
      var c = el('a', { href: a.getAttribute('href'), text: a.textContent });
      if (a.getAttribute('aria-current')) c.setAttribute('aria-current', 'page');
      return c;
    });
    var btn = el('button', { type: 'button', class: 'menu-fab-btn', 'aria-label': 'Menu', 'aria-expanded': 'false', 'aria-controls': 'menu-fab-nav' }, [el('span', { class: 'menu-fab-icon', 'aria-hidden': 'true' })]);
    var panel = el('nav', { class: 'menu-fab-nav', id: 'menu-fab-nav', 'aria-label': 'Main' }, links);
    var fab = el('div', { class: 'menu-fab' }, [panel, btn]);   // the menu opens out to the left of the button
    document.body.appendChild(fab);
    function open(on) {
      fab.classList.toggle('is-open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false');
      document.documentElement.classList.toggle('menu-open', on && matchMedia('(max-width: 720px)').matches);   // full-screen menu on phones: the page underneath stays put
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); open(!fab.classList.contains('is-open')); });
    document.addEventListener('click', function (e) { if (!fab.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fab.classList.contains('is-open')) { open(false); btn.focus(); } });
    var ticking = false, last = scrollY, down = 0;
    function update() {
      ticking = false;
      var y = Math.max(0, scrollY), dy = y - last; last = y;
      if (phone.matches) {
        // Phones (z 2026-12-23): beside the name at the top of the page; hides as you scroll down, back on any scroll up.
        if (fab.classList.contains('is-open')) return;
        if (y < h.offsetHeight) { down = 0; fab.classList.add('is-shown'); }
        else if (dy > 0) { down += dy; if (down > 40) fab.classList.remove('is-shown'); }
        else if (dy < -6) { down = 0; fab.classList.add('is-shown'); }
        return;
      }
      var past = isHome && h.getBoundingClientRect().bottom < 0;
      fab.classList.toggle('is-shown', past);
      if (!past) open(false);
    }
    update();
    addEventListener('pageshow', function () { open(false); update(); });   // coming back to a page never leaves the menu stuck open
    if (phone.addEventListener) phone.addEventListener('change', update);
    addEventListener('resize', update);
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  });
  // Home only (z 2026-12-30): round glass back-to-top button, bottom right, once you have scrolled a screen down.
  // It rides up above the footer so it never covers 'Take Me Somewhere New'.
  if (document.querySelector('.site-header.is-home')) (function () {
    var top = el('button', { type: 'button', class: 'to-top', 'aria-label': 'Back To Top' }, [el('span', { class: 'to-top-arrow', 'aria-hidden': 'true', text: '\u2191' })]);
    document.body.appendChild(top);
    var foot = document.querySelector('.site-footer'), ticking = false;
    top.addEventListener('click', function () {
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
      top.blur();
    });
    function update() {
      ticking = false;
      top.classList.toggle('is-shown', scrollY > innerHeight * 0.8);
      var lift = foot ? Math.max(0, innerHeight - foot.getBoundingClientRect().top) : 0;
      top.style.setProperty('--lift', lift + 'px');
    }
    update();
    addEventListener('resize', update);
    addEventListener('pageshow', update);
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  })();
  if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView(); }, 50); }
})();
