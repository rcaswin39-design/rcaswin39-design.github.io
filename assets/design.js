/* Design section videos for Geosynthetics India.

   YOUR VIDEOS: put each video's address between the quotes next to its name.
   - A YouTube link works, for example "https://www.youtube.com/watch?v=abc123" or "https://youtu.be/abc123"
   - An MP4 file you uploaded to the site works too, for example "/videos/my-animation.mp4"
     (upload it into a folder named videos in the repository first)
   Leave the quotes empty ("") and the page shows a neat "Animation coming soon" panel.
   To show several videos in one slot, with a button for each, list them like the
   retaining wall drainage slot below: [["Button name", "/videos/file.mp4"], ...]
   A picture with the same name as an MP4 in /videos/ (geocell.jpg for geocell.mp4) shows before it plays.
*/
var DESIGN_VIDEOS = {
  /* Highway road design */
  "highway-road-design/geogrid-reinforced": [
    ["How the geogrid works", "/videos/geogrid-reinforced-pavement.mp4"],
    ["Geogrid reinforcement in detail", "/videos/geogrid-reinforcement.mp4"]
  ],
  "highway-road-design/geocell-reinforced": "/videos/geocell-comparisons.mp4",
  "highway-road-design/erosion-slope-control": "/videos/erosion-slope-control.mp4",
  "highway-road-design/separation-geotextile": "/videos/separation-geotextile.mp4",
  "highway-road-design/glasgrid-overlay": [
    ["Glassgrid under a new overlay", "/videos/glassgrid-overlay.mp4"],
    ["Glassgrid and polyester grid", "/videos/glassgrid-vs-polyester-grid.mp4"]
  ],
  /* Warehouse flooring */
  "warehouse-flooring/geocell-geogrid": "/videos/warehouse-geocell-geogrid.mp4",
  "warehouse-flooring/geocomposite": "/videos/warehouse-drainage-geocomposite.mp4",
  /* Ground improvement */
  "ground-improvement/geocell-mattress": "/videos/geocell-foundation-mattress.mp4",
  "ground-improvement/encased-stone-columns": "/videos/encased-stone-columns.mp4",
  "ground-improvement/expansive-soils": "/videos/expansive-black-cotton-soils.mp4",
  /* Industrial internal roads */
  "industrial-internal-roads/geogrid-stabilised-roads": "/videos/geogrid-stabilised-heavy-duty-road.mp4",
  "industrial-internal-roads/geocell-yards": "/videos/geocell-container-yard.mp4",
  "industrial-internal-roads/paver-block-roads": "/videos/paver-block-road.mp4",
  "industrial-internal-roads/separation-drainage": "/videos/separation-and-drainage-layers.mp4",
  /* Working platforms */
  "working-platforms/piling-rig-platforms": "/videos/piling-rig-platform.mp4",
  "working-platforms/crane-platforms": "/videos/crane-platform.mp4",
  "working-platforms/haul-roads-laydown": "/videos/haul-roads-laydown.mp4",
  /* Basal reinforcement */
  "basal-reinforcement/embankments-soft-soil": "/videos/embankment-on-soft-soil.mp4",
  "basal-reinforcement/piled-embankments": "/videos/piled-embankment.mp4",
  "basal-reinforcement/void-bridging": "/videos/void-bridging.mp4",
  /* PVD design: preloading and vacuum preloading */
  "pvd-preloading/preloading": "/videos/pvd-preloading.mp4",
  "pvd-preloading/vacuum-preloading": "/videos/vacuum-preloading.mp4",
  /* Retaining walls */
  "retaining-walls/geocell-fascia": "/videos/geocell-fascia-wall.mp4",
  "retaining-walls/reinforced-earth-wall": "/videos/reinforced-earth-wall.mp4",
  "retaining-walls/wall-drainage": [
    ["Without drainage", "/videos/retaining-wall-failure.mp4"],
    ["Gravel and sand filter", "/videos/retaining-wall-with-gravel-filter.mp4"],
    ["Geocomposite drain", "/videos/retaining-wall-with-drain.mp4"]
  ],
  "retaining-walls/reinforced-slopes": "/videos/reinforced-slope.mp4"
};

/* ---------- nothing to change below this line ---------- */
(function () {
  function ytId(u) {
    var m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }
  function safePath(u) {
    // only site paths (/videos/x.mp4) or https links
    return /^\/[A-Za-z0-9_\-./]+$/.test(u) || /^https:\/\/[^\s"'<>]+$/.test(u);
  }
  function fill(slot) {
    var key = slot.getAttribute('data-key');
    var val = DESIGN_VIDEOS[key] || slot.getAttribute('data-video') || '';
    var title = slot.getAttribute('data-title') || 'Design animation';
    var list = [];
    if (Object.prototype.toString.call(val) === '[object Array]') {
      for (var i = 0; i < val.length; i++) if (val[i] && val[i][1] && String(val[i][1]).trim()) list.push([String(val[i][0] || ('Video ' + (i + 1))), String(val[i][1]).trim()]);
    } else if (String(val).trim()) list.push([title, String(val).trim()]);
    if (!list.length) return; // keeps the "coming soon" panel already in the page
    var box = slot.querySelector('.vbox');
    if (!show(box, list[0][1], list.length > 1 ? title + ': ' + list[0][0] : title)) return;
    slot.classList.add('has-video');
    if (list.length > 1) {
      var bar = document.createElement('div');
      bar.className = 'vtabs'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Choose a video');
      list.forEach(function (it, n) {
        var b = document.createElement('button');
        b.type = 'button'; b.textContent = (n + 1) + '. ' + it[0];
        b.setAttribute('aria-pressed', n === 0 ? 'true' : 'false');
        b.addEventListener('click', function () {
          var bs = bar.querySelectorAll('button');
          for (var k = 0; k < bs.length; k++) bs[k].setAttribute('aria-pressed', 'false');
          b.setAttribute('aria-pressed', 'true');
          show(box, it[1], title + ': ' + it[0], true);
        });
        bar.appendChild(b);
      });
      slot.appendChild(bar);
    }
  }
  function show(box, url, title, play) {
    if (!box.getAttribute('data-soon')) box.setAttribute('data-soon', box.innerHTML);
    var id = ytId(url);
    if (id) {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&modestbranding=1';
      f.title = title;
      f.loading = 'lazy';
      f.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      box.innerHTML = ''; box.appendChild(f);
      return true;
    } else if (safePath(url)) {
      var v = document.createElement('video');
      v.src = url; v.controls = true; v.muted = true; v.loop = true; v.playsInline = true;
      v.setAttribute('playsinline', ''); v.preload = 'metadata';
      v.setAttribute('aria-label', title);
      if (/^\/videos\/[^?#]+\.mp4$/i.test(url)) v.poster = url.replace(/\.mp4$/i, '.jpg');
      // a missing or broken file brings back the "coming soon" panel
      v.addEventListener('error', function () { if (v.parentNode === box) box.innerHTML = box.getAttribute('data-soon') || ''; });
      box.innerHTML = ''; box.appendChild(v);
      if (play) { var p0 = v.play(); if (p0 && p0.catch) p0.catch(function () {}); }
      // play muted when it scrolls into view, pause when it leaves
      if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
        }, { threshold: 0.5 }).observe(v);
      }
      return true;
    }
    return false;
  }
  function run() { var s = document.querySelectorAll('.vslot[data-key]'); for (var i = 0; i < s.length; i++) fill(s[i]); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
