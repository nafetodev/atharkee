
/* Tema awal sebelum halaman digambar: pilihan tersimpan pengguna,
   kalau belum ada ikuti prefers-color-scheme perangkat. */
(function(){
  var t = null;
  try { t = localStorage.getItem("atharkee-theme"); } catch (e) {}
  if (t !== "dark" && t !== "light") {
    t = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", t);
})();


(function(){
  "use strict";
  var WA = "https://wa.me/6283846903703";

  /* Marquee */
  var words = ["PDH","Jersey","Kaos","Sablon","Bordir","Merch Event","Baju Lapangan","ID Card"];
  var track = document.getElementById("marqueeTrack");
  var html = "";
  for (var r = 0; r < 2; r++) {
    for (var i = 0; i < words.length; i++) {
      html += "<span>" + words[i] + " <em>✦</em></span>";
    }
  }
  track.innerHTML = html;

  /* Navigasi adaptif: laptop (>=1024px) navbar horizontal penuh,
     HP/tablet hamburger garis tiga membuka panel menu. Tandai menu
     aktif mengikuti posisi scroll; header diberi bayangan saat scroll. */
  var header = document.querySelector("header");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#mainNav ul a"));
  function setActive(id){
    navLinks.forEach(function(a){
      var on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", on);
      if (on) {
        a.setAttribute("aria-current", "true");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }
  var menuToggle = document.getElementById("menuToggle");
  var menuClose = document.getElementById("menuClose");
  var mainNav = document.getElementById("mainNav");
  function setMenu(open, returnFocus){
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    if (open) {
      menuClose.focus();
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }
  function menuIsOpen(){ return mainNav.classList.contains("open"); }
  menuToggle.addEventListener("click", function(){ setMenu(!menuIsOpen(), false); });
  menuClose.addEventListener("click", function(){ setMenu(false, true); });
  navLinks.forEach(function(a){
    a.addEventListener("click", function(){ if (menuIsOpen()) setMenu(false, false); });
  });
  document.addEventListener("click", function(e){
    if (menuIsOpen() && !header.contains(e.target)) setMenu(false, false);
  });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && menuIsOpen()) setMenu(false, true);
  });
  window.addEventListener("resize", function(){
    if (window.innerWidth >= 901 && menuIsOpen()) setMenu(false, false);
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-38% 0px -55% 0px" });
    navLinks.forEach(function(a){
      var sec = document.getElementById(a.getAttribute("href").slice(1));
      if (sec) spy.observe(sec);
    });
  }
  window.addEventListener("scroll", function(){
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  /* Studio desain: ilustrasi SVG tiga produk (kemeja organisasi, kaos
     lengan panjang, kaos sport) tampak depan-belakang. Satu sumber
     state: produk + nama warna + nama tim. Warna pilihan diterapkan
     lewat variabel --g* sehingga badan, lengan, kerah, plaket, saku,
     manset, dan striping selalu satu keluarga warna yang harmonis —
     tidak ada sisa warna lama. Teks/logo memakai --g-ink yang selalu
     kontras terhadap warna pakaian. */
  var PALETTES = {
    "Hitam":  { hex:"#151515", g:"#23232b", light:"#454552", dark:"#121218",
                darker:"#070708", ink:"#ffffff", patchText:"#121218",
                accent:"#f1e7d3", accentInk:"#15151c", tint:"rgba(21,21,21,.13)" },
    "Putih":  { hex:"#f5f2ec", g:"#f3efe6", light:"#ffffff", dark:"#ddd4c2",
                darker:"#c4b89e", ink:"#1d3557", patchText:"#ffffff",
                accent:"#e7dcc6", accentInk:"#1d3557", tint:"rgba(196,184,158,.28)" },
    "Navy":   { hex:"#1d3557", g:"#1e3a5f", light:"#35608f", dark:"#152c49",
                darker:"#0d1f36", ink:"#ffffff", patchText:"#152c49",
                accent:"#f1e7d3", accentInk:"#152c49", tint:"rgba(30,58,95,.15)" },
    "Marun":  { hex:"#6d1d2c", g:"#711f30", light:"#9a364c", dark:"#4e1220",
                darker:"#360a16", ink:"#fff3e6", patchText:"#4e1220",
                accent:"#f1e7d3", accentInk:"#4e1220", tint:"rgba(113,31,48,.14)" },
    "Cokelat":{ hex:"#5b3a29", g:"#65402c", light:"#8a5f43", dark:"#452a1c",
                darker:"#2f1c11", ink:"#fff6ec", patchText:"#452a1c",
                accent:"#f1e7d3", accentInk:"#452a1c", tint:"rgba(101,64,44,.15)" },
    "Oranye": { hex:"#ff5a4e", g:"#f25c4a", light:"#ff8a76", dark:"#cf3f30",
                darker:"#a82c20", ink:"#ffffff", patchText:"#cf3f30",
                accent:"#f6ecd9", accentInk:"#a82c20", tint:"rgba(242,92,74,.16)" }
  };
  var products = {
    pdh:   { label:"Kemeja Organisasi", code:"Kemeja — 01",
             title:"Kemeja organisasi (PDH)",
             desc:"Bahan Union Drill yang tegas dan rapi untuk organisasi, BEM, himpunan, dan panitia — kerah, epaulet bahu, saku dada, bordir logo dan nama, identitas di punggung.",
             specs:["Bahan Union Drill","Bordir logo & nama","Saku dada & name patch"],
             colorName:"Navy" },
    kaos:  { label:"Kaos Lengan Panjang", code:"Kaos — 02",
             title:"Kaos lengan panjang",
             desc:"Kaos katun combed 24s premium yang adem untuk kelas, komunitas, dan event — logo kecil di dada, nama tim di dada, emblem besar di punggung.",
             specs:["Katun combed 24s premium","Sablon dada & punggung","Logo dada"],
             colorName:"Cokelat" },
    jersey:{ label:"Kaos Sport", code:"Sport — 03",
             title:"Kaos sport (jersey)",
             desc:"Jersey lengan pendek bahan dembos bertekstur timbul yang adem, printing sublim rapi — panel diagonal atletis, nama dan nomor di punggung, siap event maupun latihan.",
             specs:["Bahan dembos tekstur timbul","Printing sublim","Nama & nomor punggung"],
             colorName:"Hitam" }
  };
  var state = { product:"pdh", colorName:products.pdh.colorName, team:"" };
  var stage = document.getElementById("stage");
  var garmentSets = document.querySelectorAll("[data-set]");
  var teamTexts = document.querySelectorAll("[data-team]");
  var namePatch = document.getElementById("namePatch");
  var stageLabel = document.getElementById("stageLabel");
  var stageDot = document.getElementById("stageDot");
  var stageCode = document.getElementById("stageCode");
  var stageSpecs = document.getElementById("stageSpecs");
  var studioTitle = document.getElementById("studioTitle");
  var studioDesc = document.getElementById("studioDesc");
  var studioCta = document.getElementById("studioCta");

  function renderStudio(){
    var p = products[state.product];
    var pal = PALETTES[state.colorName];
    stage.setAttribute("data-product", state.product);
    stage.style.setProperty("--g", pal.g);
    stage.style.setProperty("--g-darker", pal.darker);
    stage.style.setProperty("--g-accent", pal.accent);
    stage.style.setProperty("--g-accent-ink", pal.accentInk);
    stage.style.setProperty("--g-ink", pal.ink);
    stage.style.setProperty("--stage-tint", pal.tint);
    garmentSets.forEach(function(set){
      var active = set.getAttribute("data-set") === state.product;
      set.classList.toggle("is-active", active);
      if (active) { set.removeAttribute("aria-hidden"); }
      else { set.setAttribute("aria-hidden", "true"); }
    });
    document.querySelectorAll(".chip[data-product]").forEach(function(b){
      b.setAttribute("aria-pressed",
        b.getAttribute("data-product") === state.product ? "true" : "false");
    });
    document.querySelectorAll(".swatch").forEach(function(b){
      b.setAttribute("aria-pressed",
        b.getAttribute("data-name") === state.colorName ? "true" : "false");
    });
    var team = (state.team || "TIM KAMU").toUpperCase();
    namePatch.textContent = team;
    teamTexts.forEach(function(t){
      var base = parseFloat(t.getAttribute("data-base"));
      var maxw = parseFloat(t.getAttribute("data-maxw")) || 148;
      t.textContent = team;
      t.setAttribute("font-size", base);
      /* Ukur lebar huruf sebenarnya lalu kecilkan seperlunya,
         supaya nama pendek maupun panjang selalu muat di badan
         baju — tidak terpotong dan tidak keluar sisi. */
      var w = 0;
      try { w = t.getComputedTextLength(); } catch (e) { w = 0; }
      if (w > maxw) {
        t.setAttribute("font-size", Math.max(4, base * maxw / w).toFixed(1));
      }
    });
    stageLabel.textContent = p.label + " · " + state.colorName;
    stageDot.style.background = pal.hex;
    stageCode.textContent = p.code;
    stageSpecs.innerHTML = p.specs.map(function(x){
      return "<span>" + x + "</span>";
    }).join("");
    studioTitle.textContent = p.title;
    studioDesc.textContent = p.desc;
    var msg = "Halo Arke \uD83D\uDC4B Saya ingin konsultasi desain gratis dari studio desain.\n" +
              "Produk: " + p.label + "\nWarna utama: " + state.colorName +
              "\nNama tim/komunitas: " + (state.team || "TIM KAMU") +
              "\nBoleh dibantu info bahan, minimal order, dan estimasinya? Terima kasih \uD83D\uDE4F";
    studioCta.href = WA + "?text=" + encodeURIComponent(msg);
  }
  function morphStage(){
    stage.classList.remove("morphing");
    void stage.offsetWidth;
    stage.classList.add("morphing");
  }
  document.querySelectorAll(".chip[data-product]").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.product = btn.getAttribute("data-product");
      /* Ganti produk kembali ke warna awal produk itu. */
      state.colorName = products[state.product].colorName;
      renderStudio();
      morphStage();
    });
  });
  document.querySelectorAll(".swatch").forEach(function(btn){
    btn.addEventListener("click", function(){
      state.colorName = btn.getAttribute("data-name");
      renderStudio();
      morphStage();
    });
  });
  document.getElementById("teamName").addEventListener("input", function(e){
    state.team = e.target.value.trim();
    renderStudio();
  });
  renderStudio();

  /* Putar 3D: seret pakaian untuk rotateY mengelilingi sumbu vertikal,
     sisi depan bertransisi mulus ke belakang. Putaran otomatis pelan
     berjalan sampai pertama kali disentuh; prefers-reduced-motion
     mematikannya. touch-action:pan-y di CSS menjaga scroll vertikal
     halaman tetap jalan saat menyeret di HP. */
  (function(){
    var table = document.getElementById("turntable");
    var inner = document.getElementById("turnInner");
    var shadow = document.getElementById("turnShadow");
    var btnFront = document.getElementById("btnFront");
    var btnBack = document.getElementById("btnBack");
    if (!table || !inner) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var rot = 0, vel = 0, target = null, dragging = false;
    var auto = !reduced, lastX = 0, lastT = 0, raf = null, prevTs = 0;

    function facing(){
      var c = Math.cos(rot * Math.PI / 180);
      return c >= 0 ? "front" : "back";
    }
    function apply(){
      inner.style.transform = "rotateY(" + rot.toFixed(2) + "deg)";
      var k = Math.abs(Math.cos(rot * Math.PI / 180));
      shadow.style.transform = "scaleX(" + (0.45 + 0.55 * k).toFixed(3) + ")";
      shadow.style.opacity = (0.55 + 0.45 * k).toFixed(3);
      var f = facing();
      btnFront.setAttribute("aria-pressed", f === "front" ? "true" : "false");
      btnBack.setAttribute("aria-pressed", f === "back" ? "true" : "false");
      var norm = ((rot % 360) + 360) % 360;
      table.setAttribute("aria-valuenow", Math.round(norm));
      table.setAttribute("aria-valuetext",
        norm < 45 || norm > 315 ? "Tampak depan" :
        norm > 135 && norm < 225 ? "Tampak belakang" : "Tampak samping miring");
    }
    function tick(ts){
      raf = null;
      var dt = Math.min(50, ts - (prevTs || ts)); prevTs = ts;
      if (dragging) { apply(); return; }
      if (target !== null) {
        var diff = target - rot;
        rot += diff * Math.min(1, dt / 140);
        if (Math.abs(diff) < 0.4) { rot = target; target = null; }
        apply();
        if (target !== null) raf = requestAnimationFrame(tick);
        return;
      }
      if (Math.abs(vel) > 0.005) {
        rot += vel * dt;
        vel *= Math.pow(0.94, dt / 16.7);
        apply();
        raf = requestAnimationFrame(tick);
        return;
      }
      if (auto) {
        rot += dt * 0.011; /* ~11 derajat/detik, pelan */
        apply();
        raf = requestAnimationFrame(tick);
      }
    }
    function kick(){
      if (!raf) { prevTs = 0; raf = requestAnimationFrame(tick); }
    }
    function goTo(face){
      auto = false; vel = 0;
      var base = face === "back" ? 180 : 0;
      var turns = Math.round((rot - base) / 360);
      target = base + turns * 360;
      if (reduced) { rot = target; target = null; apply(); return; }
      kick();
    }
    btnFront.addEventListener("click", function(){ goTo("front"); });
    btnBack.addEventListener("click", function(){ goTo("back"); });

    table.addEventListener("pointerdown", function(e){
      dragging = true; auto = false; target = null; vel = 0;
      lastX = e.clientX; lastT = performance.now();
      try { table.setPointerCapture(e.pointerId); } catch (err) {}
    });
    table.addEventListener("pointermove", function(e){
      if (!dragging) return;
      var now = performance.now();
      var dx = e.clientX - lastX;
      var dt = Math.max(1, now - lastT);
      rot += dx * 0.45;
      vel = (dx * 0.45) / dt;
      lastX = e.clientX; lastT = now;
      apply();
    });
    function endDrag(){
      if (!dragging) return;
      dragging = false;
      if (reduced) vel = 0;
      kick();
    }
    table.addEventListener("pointerup", endDrag);
    table.addEventListener("pointercancel", endDrag);
    table.addEventListener("keydown", function(e){
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        auto = false; target = null; vel = 0;
        rot += e.key === "ArrowRight" ? 18 : -18;
        apply();
      }
    });
    /* Jeda putaran otomatis saat studio tidak terlihat. */
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if (en.isIntersecting) { if (auto) kick(); }
          else if (raf && auto && !dragging && target === null) {
            cancelAnimationFrame(raf); raf = null;
          }
        });
      }, { threshold: 0.15 }).observe(table);
    }
    apply();
    kick();
  })();

  /* Filter portofolio */
  var filterBtns = document.querySelectorAll("#portofolio .filter-btn");
  var works = document.querySelectorAll(".work");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function(b){
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var applyWork = function(){
        works.forEach(function(card){
          var cats = card.getAttribute("data-cat").split(" ");
          card.hidden = !(f === "semua" || cats.indexOf(f) !== -1);
        });
      };
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.startViewTransition) {
        document.startViewTransition(applyWork);
      } else { applyWork(); }
    });
  });

  /* Galeri + lightbox: render bertahap 20 foto dulu supaya scroll
     ringan dan tidak putih, tombol "Tampilkan foto berikutnya"
     membuka sisanya; filter/pencarian tetap mengakses semua foto.
     Filter memakai View Transition (morph) bila didukung. */
  var galleryItems = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll(".gallery-open"));
  var galleryFilterBtns = document.querySelectorAll(".gallery-filter");
  var gallerySearch = document.getElementById("gallerySearch");
  var galleryCount = document.getElementById("galleryCount");
  var galleryEmpty = document.getElementById("galleryEmpty");
  var galleryMore = document.getElementById("galleryMore");
  var activeGalleryFilter = "semua";
  var visibleGalleryButtons = galleryButtons.slice();
  var GALLERY_PAGE = 20;
  var galleryLimit = GALLERY_PAGE;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function withMorph(fn){
    if (!reducedMotion && document.startViewTransition) {
      document.startViewTransition(fn);
    } else { fn(); }
  }

  function applyGallery(){
    var query = gallerySearch.value.trim().toLowerCase();
    var matching = [];
    galleryItems.forEach(function(item){
      var cats = item.getAttribute("data-cat").split(" ");
      var matchFilter = activeGalleryFilter === "semua" || cats.indexOf(activeGalleryFilter) !== -1;
      var matchSearch = !query || item.getAttribute("data-search").indexOf(query) !== -1;
      if (matchFilter && matchSearch) matching.push(item);
    });
    visibleGalleryButtons = [];
    galleryItems.forEach(function(item){ item.hidden = true; });
    matching.slice(0, galleryLimit).forEach(function(item){
      item.hidden = false;
      visibleGalleryButtons.push(item.querySelector(".gallery-open"));
    });
    galleryCount.textContent = !matching.length
      ? "Tidak ada foto yang cocok"
      : "Menampilkan " + visibleGalleryButtons.length + " dari " + matching.length + " foto";
    galleryEmpty.hidden = matching.length !== 0;
    galleryMore.hidden = matching.length <= galleryLimit;
  }
  galleryFilterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      activeGalleryFilter = btn.getAttribute("data-gallery-filter");
      galleryFilterBtns.forEach(function(b){
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      galleryLimit = GALLERY_PAGE;
      withMorph(applyGallery);
    });
  });
  gallerySearch.addEventListener("input", function(){
    galleryLimit = GALLERY_PAGE;
    applyGallery();
  });
  galleryMore.addEventListener("click", function(){
    /* Pertahankan posisi scroll persis: kartu baru muncul di tempat
       tombol tadi berada, tampilan tidak melompat mengikuti tombol
       yang terdorong ke bawah (scroll anchoring juga dimatikan
       lewat CSS overflow-anchor di area galeri). */
    var keepY = window.scrollY;
    var shownBefore = visibleGalleryButtons.length;
    galleryLimit += GALLERY_PAGE;
    applyGallery();
    visibleGalleryButtons.slice(shownBefore).forEach(function(btn){
      var item = btn.closest(".gallery-item");
      if (item) item.classList.add("just-shown");
    });
    window.scrollTo(0, keepY);
    requestAnimationFrame(function(){ window.scrollTo(0, keepY); });
  });
  applyGallery();

  /* Foto memudar masuk di atas placeholder lembut, bukan putih kosong. */
  document.querySelectorAll(".gallery-open img,.work-visual img,.service-media,.article-visual img").forEach(function(img){
    if (img.complete && img.naturalWidth) return;
    img.classList.add("img-pending");
    img.addEventListener("load", function(){ img.classList.remove("img-pending"); }, { once: true });
    img.addEventListener("error", function(){ img.classList.remove("img-pending"); }, { once: true });
  });

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxMeta = document.getElementById("lightboxMeta");
  var lightboxTitle = document.getElementById("lightboxTitle");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxIndex = 0;
  var lastGalleryFocus = null;

  function showLightbox(index){
    if (!visibleGalleryButtons.length) return;
    lightboxIndex = (index + visibleGalleryButtons.length) % visibleGalleryButtons.length;
    var btn = visibleGalleryButtons[lightboxIndex];
    var img = btn.querySelector("img");
    lightboxImg.src = btn.getAttribute("data-full");
    lightboxImg.alt = btn.getAttribute("data-title") || img.alt || "Foto galeri Atharkee";
    lightboxMeta.textContent = btn.getAttribute("data-date");
    lightboxTitle.textContent = btn.getAttribute("data-title");
    lightboxCaption.textContent = btn.getAttribute("data-caption");
  }
  function openLightbox(btn){
    lastGalleryFocus = btn;
    showLightbox(visibleGalleryButtons.indexOf(btn));
    withMorph(function(){
      lightbox.hidden = false;
      lightbox.classList.add("open");
      document.body.classList.add("modal-open");
    });
    lightboxClose.focus();
  }
  function closeLightbox(){
    withMorph(function(){
      lightbox.classList.remove("open");
      lightbox.hidden = true;
      document.body.classList.remove("modal-open");
    });
    lightboxImg.removeAttribute("src");
    if (lastGalleryFocus) lastGalleryFocus.focus();
  }
  galleryButtons.forEach(function(btn){
    btn.addEventListener("click", function(){ openLightbox(btn); });
  });
  lightboxClose.addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", function(){ showLightbox(lightboxIndex - 1); });
  document.getElementById("lightboxNext").addEventListener("click", function(){ showLightbox(lightboxIndex + 1); });
  lightbox.addEventListener("click", function(e){ if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function(e){
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
  });

  /* Tema gelap/terang: toggle di navbar, pilihan tersimpan,
     awal mengikuti prefers-color-scheme (ditetapkan skrip di head). */
  var themeToggle = document.getElementById("themeToggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeButton(){
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeToggle.setAttribute("aria-pressed", dark ? "true" : "false");
    themeToggle.setAttribute("aria-label", dark ? "Aktifkan tema terang" : "Aktifkan tema gelap");
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#0c1424" : "#16233f");
  }
  themeToggle.addEventListener("click", function(){
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("atharkee-theme", next); } catch (e) {}
    syncThemeButton();
  });
  syncThemeButton();

  /* Tombol WhatsApp melayang (ikon kecil) sembunyi selama hero
     terlihat — di hero sudah ada CTA utama, tidak dobel menimpa
     foto/teks. Muncul halus sesudah hero lewat. */
  var waFloat = document.querySelector(".wa-float");
  var heroSec = document.getElementById("beranda");
  if (waFloat && heroSec && "IntersectionObserver" in window) {
    waFloat.classList.add("wa-hidden");
    new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        waFloat.classList.toggle("wa-hidden", en.isIntersecting);
      });
    }, { threshold: 0.12 }).observe(heroSec);
  }

  /* Ikon melayang menghindar dari teks kartu galeri: selama kotak
     ikon bersinggungan dengan judul/tanggal kartu mana pun, ikon
     menyusut hilang (kelas wa-dodge); begitu teks lewat, ikon
     kembali. Cek dibatasi satu kali per frame saat scroll/resize/
     klik (filter & tombol foto berikutnya mengubah susunan kartu). */
  if (waFloat) {
    var galleryTexts = document.querySelectorAll(".gallery-meta strong, .gallery-meta small");
    var dodgeQueued = false;
    function checkWaDodge(){
      dodgeQueued = false;
      if (waFloat.classList.contains("wa-hidden")) {
        waFloat.classList.remove("wa-dodge");
        return;
      }
      var f = waFloat.getBoundingClientRect();
      var pad = 6, hit = false;
      for (var i = 0; i < galleryTexts.length; i++) {
        var r = galleryTexts[i].getBoundingClientRect();
        if (!r.width || r.bottom < f.top - pad || r.top > f.bottom + pad) continue;
        if (r.left < f.right + pad && r.right > f.left - pad) { hit = true; break; }
      }
      waFloat.classList.toggle("wa-dodge", hit);
    }
    function queueWaDodge(){
      if (!dodgeQueued) { dodgeQueued = true; requestAnimationFrame(checkWaDodge); }
    }
    window.addEventListener("scroll", queueWaDodge, { passive: true });
    window.addEventListener("resize", queueWaDodge);
    document.addEventListener("click", queueWaDodge, true);
    queueWaDodge();
  }

  /* Form penawaran -> WhatsApp */
  document.getElementById("quoteForm").addEventListener("submit", function(e){
    e.preventDefault();
    var nama = document.getElementById("qNama").value.trim();
    var instansi = document.getElementById("qInstansi").value.trim();
    var produk = document.getElementById("qProduk").value;
    var jumlah = document.getElementById("qJumlah").value.trim();
    var kebutuhan = document.getElementById("qKebutuhan").value.trim();
    var lines = ["Halo Arke \uD83D\uDC4B Saya ingin minta penawaran dan konsultasi desain gratis."];
    if (nama) lines.push("Nama: " + nama);
    if (instansi) lines.push("Sekolah/kampus/komunitas: " + instansi);
    lines.push("Produk: " + produk);
    if (jumlah) lines.push("Perkiraan jumlah: " + jumlah + " pcs");
    if (kebutuhan) lines.push("Kebutuhan: " + kebutuhan);
    lines.push("Terima kasih \uD83D\uDE4F");
    window.open(WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
})();
