/* PANDURI marketing kit — the shared drawing parts of every composition.
   PDK.background(canvas, {W, H, u, slide, panorama, ornamentY})  wood grain, glows, the three strings, ornament, film grain
   PDK.device(img, {w, ipad})                                    a device frame around a real screenshot (returns {el, h})
   Everything is in pixels of the final image; u is "one pixel of the 1320-wide reference design". */
(function () {
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var uid = 0;

  function background(cv, o) {
    var W = o.W, H = o.H, u = o.u, s = o.slide || {}, pano = o.panorama || { index: 0, count: 1 }, id = 'k' + (uid++);
    var bg = el('div', 'bg'); cv.appendChild(bg);
    bg.appendChild(el('div', 'base'));
    (s.glows || [{ x: .5, y: .62, r: .9, c: 'rgba(185,129,80,.55)' }, { x: .1, y: .05, r: .6, c: 'rgba(146,97,61,.35)' }]).forEach(function (g) {
      var d = el('div', 'glow'), R = g.r * Math.max(W, H * .46);
      d.style.cssText += ';left:' + (g.x * W - R / 2) + 'px;top:' + (g.y * H - R / 2) + 'px;width:' + R + 'px;height:' + R + 'px;background:' + g.c;
      bg.appendChild(d);
    });
    // wood: stretched fractal noise reads as grain; tinted bronze, masked to a soft diagonal band
    var wood = el('div', 'wood');
    wood.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><defs>' +
      '<filter id="' + id + 'w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + (0.0018 / u).toFixed(5) + ' ' + (0.055 / u).toFixed(5) + '" numOctaves="4" seed="' + (s.seed || 7) + '"/>' +
      '<feColorMatrix values="0 0 0 0 .73  0 0 0 0 .5  0 0 0 0 .31  0 0 0 1.6 -.55"/></filter>' +
      '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>' +
      '<mask id="' + id + 'm"><rect width="100%" height="100%" fill="url(#' + id + 'g)"/></mask></defs>' +
      '<g mask="url(#' + id + 'm)"><g transform="rotate(' + (s.woodAngle != null ? s.woodAngle : -8) + ' ' + W / 2 + ' ' + H / 2 + ') scale(1.3) translate(' + (-W * .12) + ' ' + (-H * .12) + ')"><rect width="' + W + '" height="' + H + '" filter="url(#' + id + 'w)"/></g></g></svg>';
    bg.appendChild(wood);
    // the three strings A · C♯ · E — one drawing across a panorama (slides 1–3 share it)
    if (s.strings !== false) {
      var PW = W * pano.count, off = -W * pano.index, sw = 1.6 * u, y0 = s.stringsY != null ? s.stringsY : .5, st = el('div', 'strings');
      var paths = [0, 1, 2].map(function (k) {
        var y = H * y0 + (k - 1) * 22 * u * (H / W > 1.5 ? 2.9 : 1.4), a = Math.min(H * .06, 170 * u), p = 'M -40 ' + (y + a);
        for (var i = 0; i <= 3 * pano.count; i++) { var x = (i + .5) * PW / (3 * pano.count); p += ' S ' + (x - PW / (6 * pano.count)) + ' ' + (y + (i % 2 ? a : -a) * .8) + ' ' + x + ' ' + (y + (i % 2 ? -a : a) * .25); }
        p += ' L ' + (PW + 40) + ' ' + y;
        return '<path d="' + p + '" fill="none" stroke="url(#' + id + 's)" stroke-width="' + (sw * (1.6 - k * .3)) + '" stroke-linecap="round"/>';
      }).join('');
      st.innerHTML = '<svg width="' + PW + '" height="' + H + '" style="left:' + off + 'px" viewBox="0 0 ' + PW + ' ' + H + '"><defs><linearGradient id="' + id + 's" x1="0" x2="1"><stop offset="0" stop-color="#DFB58C" stop-opacity="0"/><stop offset=".2" stop-color="#DFB58C" stop-opacity=".55"/><stop offset=".5" stop-color="#F0CFA8" stop-opacity=".8"/><stop offset=".8" stop-color="#B98150" stop-opacity=".55"/><stop offset="1" stop-color="#B98150" stop-opacity="0"/></linearGradient></defs>' + paths + '</svg>';
      st.style.opacity = s.stringsOpacity != null ? s.stringsOpacity : .5;
      bg.appendChild(st);
    }
    // ornament: interlaced rhombi with a small cross-rosette, after Georgian stone carving (an original drawing)
    if (s.ornament !== false && o.ornamentY !== null) {
      var orn = el('div', 'ornament'), oh = 46 * u, step = oh * 1.6, n = Math.ceil(W / step) + 2, g = '';
      orn.style.height = oh + 'px';
      for (var i = -1; i < n; i++) {
        var cx = i * step + (W % step) / 2, cy = oh / 2, r = oh * .42;
        g += '<path d="M' + (cx - step / 2) + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' L' + (cx + step / 2) + ' ' + cy + ' L' + cx + ' ' + (cy + r) + ' Z" fill="none"/>';
        g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .22) + '" fill="none"/>';
        g += '<path d="M' + (cx - r * .5) + ' ' + cy + ' H' + (cx + r * .5) + ' M' + cx + ' ' + (cy - r * .5) + ' V' + (cy + r * .5) + '"/>';
      }
      orn.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + oh + '"><defs><linearGradient id="' + id + 'o" x1="0" x2="1"><stop offset="0" stop-color="#B98150" stop-opacity="0"/><stop offset=".25" stop-color="#DFB58C"/><stop offset=".75" stop-color="#DFB58C"/><stop offset="1" stop-color="#B98150" stop-opacity="0"/></linearGradient></defs><g stroke="url(#' + id + 'o)" stroke-width="' + (1.4 * u) + '">' + g + '</g>' +
        '<line x1="0" x2="' + W + '" y1="' + u + '" y2="' + u + '" stroke="url(#' + id + 'o)" stroke-width="' + u + '"/><line x1="0" x2="' + W + '" y1="' + (oh - u) + '" y2="' + (oh - u) + '" stroke="url(#' + id + 'o)" stroke-width="' + u + '"/></svg>';
      orn.style.top = ((o.ornamentY != null ? o.ornamentY : .965) * H - oh / 2) + 'px';
      bg.appendChild(orn);
    }
    var gr = el('div', 'grain');
    gr.innerHTML = '<svg width="100%" height="100%"><filter id="' + id + 'n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#' + id + 'n)"/></svg>';
    bg.appendChild(gr);
    bg.appendChild(el('div', 'vignette'));
    return bg;
  }

  // a device frame around a real screenshot; w = outer width; height follows the screenshot's own aspect
  function device(img, o) {
    var w = o.w, isPad = !!o.ipad, aspect = img.naturalWidth / img.naturalHeight;
    var edgeR = .012, bezR = isPad ? .028 : .022, k = 2 * edgeR + 2 * bezR;
    var h = (1 - k) * w / aspect + k * w, edge = w * edgeR, bez = w * bezR, rIn = isPad ? w * .03 : w * .125;
    var d = el('div', 'device'); d.style.width = w + 'px'; d.style.height = h + 'px';
    d.style.setProperty('--edge', edge + 'px'); d.style.setProperty('--bezel', bez + 'px');
    d.style.setProperty('--r-in', rIn + 'px'); d.style.setProperty('--r-out', (rIn + edge + bez) + 'px');
    if (o.halo !== false) d.appendChild(el('div', 'halo'));
    d.appendChild(el('div', 'shadow'));
    if (!isPad) {
      [[.2, .055], [.27, .09], [.37, .09]].forEach(function (p) { var b = el('div', 'btn-side'); b.style.cssText = 'left:' + (-edge * .8) + 'px;top:' + (p[0] * h) + 'px;height:' + (p[1] * h) + 'px'; d.appendChild(b); });
      var pw = el('div', 'btn-side'); pw.style.cssText = 'right:' + (-edge * .8) + 'px;top:' + (.3 * h) + 'px;height:' + (.13 * h) + 'px;transform:scaleX(-1)'; d.appendChild(pw);
    }
    var fr = el('div', 'frame'), bz = el('div', 'bezel'), sc = el('div', 'screen');
    sc.appendChild(img);
    if (!isPad) { var sw = w - 2 * edge - 2 * bez, isl = el('div', 'island'); isl.style.cssText = 'top:' + (sw * .026) + 'px;width:' + (sw * .285) + 'px;height:' + (sw * .084) + 'px'; sc.appendChild(isl); }
    sc.appendChild(el('div', 'gloss'));
    bz.appendChild(sc); fr.appendChild(bz); d.appendChild(fr);
    return { el: d, h: h, w: w };
  }

  function load(src) { return new Promise(function (res, rej) { var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { rej(new Error('image ' + src)); }; i.src = src; }); }
  function config() { return window.__CFG || (location.hash.length > 1 ? JSON.parse(decodeURIComponent(location.hash.slice(1))) : null); }
  function ready(ok) { requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.dataset.ready = ok === false ? 'error' : '1'; }); }); }
  window.PDK = { el: el, background: background, device: device, load: load, config: config, ready: ready };
})();
