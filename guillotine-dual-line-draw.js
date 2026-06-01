{
  let c = {
      selector: "[data-card]",
      startPercent: 68,
      drawSpeed: 3350,
      drawEase: "power3.out",
      startCopies: 4,
      drawOpacity: 1,
      baseOnloadSpeed: 1400,
      baseOnloadEase: "power3.out"
    },
    d = {
      "power1.in": (t) => t,
      "power1.out": (t) => 1 - Math.pow(1 - t, 1),
      "power1.inOut": (t) => (t < 0.5 ? Math.pow(2 * t, 1) / 2 : 1 - Math.pow(2 * (1 - t), 1) / 2),
      "power2.in": (t) => t * t,
      "power2.out": (t) => 1 - Math.pow(1 - t, 2),
      "power2.inOut": (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
      "power3.in": (t) => t * t * t,
      "power3.out": (t) => 1 - Math.pow(1 - t, 3),
      "power3.inOut": (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
      "power4.in": (t) => t * t * t * t,
      "power4.out": (t) => 1 - Math.pow(1 - t, 4),
      "power4.inOut": (t) => (t < 0.5 ? 8 * Math.pow(t, 4) : 1 - Math.pow(-2 * t + 2, 4) / 2)
    };
  function w(t, e) {
    var a = t.x - e.x,
      t = t.y - e.y;
    return a * a + t * t;
  }
  function m(t, e, a) {
    var r,
      o,
      n = +("" + t.dataset.len),
      e = Math.max(0, Math.min(n, e)),
      a = Math.max(0, Math.min(n, a));
    t.style.strokeDasharray =
      0.001 < a
        ? 0.001 < e
          ? (r = n - e) < a
            ? (o = Math.min(e, a - r)) + " " + Math.max(0, e - o) + " " + r + " " + n
            : "0 " + e + " " + a + " " + n
          : a + " " + n
        : "0 " + n;
    t.style.strokeDashoffset = "0";
  }
  function g(t, e) {
    var a = document.createElementNS("http://www.w3.org/2000/svg", "path"),
      r = t.getAttribute("d");
    return (
      r && a.setAttribute("d", r),
      a.setAttribute("stroke", e || t.getAttribute("stroke") || "#c6a75e"),
      a.setAttribute("stroke-width", t.getAttribute("stroke-width") || "2"),
      a.setAttribute("stroke-miterlimit", t.getAttribute("stroke-miterlimit") || "10"),
      a.setAttribute("fill", "none"),
      (a.style.opacity = "0"),
      (a.style.strokeDashoffset = "0"),
      a
    );
  }
  document.querySelectorAll(c.selector).forEach(function (a) {
    if (!a.__svgDrawBound) {
      a.removeAttribute("data-svg-draw-ready");
      let i = a.querySelector(".card-border-svg.base"),
        f = a.querySelector(".card-border-svg.draw");
      if (i && f) {
        let e = { startPercent: 68, drawSpeed: 3350, drawEase: c.drawEase, startCopies: 4, drawOpacity: 1 },
          l = null,
          n = null,
          u = 0,
          p = [],
          s = [],
          o = null,
          t;
        if (
          ((t = Array.from(i.querySelectorAll("path"))),
          (f.innerHTML = ""),
          (p = []),
          (s = []),
          (o = null),
          t.forEach((e) => {
            var a = [],
              r = [];
            for (let t = 0; t < 4; t += 1) {
              var o = g(e, e.getAttribute("data-draw-stroke") || "#c6a75e"),
                o = (f.appendChild(o), a.push(o), g(e, e.getAttribute("stroke") || "#8f939b"));
              i.appendChild(o), r.push(o);
            }
            e.style.opacity = "0";
            let n = a[0] ? a[0].getTotalLength() : 0;
            a.forEach((t) => {
              (t.dataset.len = "" + n), m(t, 0, 0);
            }),
              r.forEach((t) => {
                (t.dataset.len = "" + n), m(t, 0, 0);
              });
            var t = { len: n, startOffset: 0, startOffsets: [0] };
            p.push({ copies: a, ...t }), s.push({ copies: r, ...t });
          }),
          (o = p[0] || null),
          p.length && o)
        ) {
          let t = o.len,
            e = 0.68 * t,
            r = o.copies[0].getPointAtLength(e);
          p.forEach((a, t) => {
            (a.startOffset =
              a === o
                ? e
                : ((e, a) => {
                    let r = +("" + e.dataset.len) || e.getTotalLength(),
                      o = Math.max(24, Math.ceil(r / 18)),
                      n = 0,
                      s = 1 / 0;
                    for (let t = 0; t <= o; t += 1) {
                      var i = (t / o) * r,
                        l = w(e.getPointAtLength(i), a);
                      l < s && ((s = l), (n = i));
                    }
                    let u = Math.max(0, n - r / o),
                      p = Math.min(r, n + r / o);
                    for (let t = 0; t < 10; t += 1) {
                      var f = u + (p - u) / 3,
                        h = p - (p - u) / 3,
                        c = w(e.getPointAtLength(f), a);
                      w(e.getPointAtLength(h), a) < c ? (u = f) : (p = h);
                    }
                    return 0.5 * (u + p);
                  })(a.copies[0], r)),
              (a.startOffsets = Array.from({ length: 4 }, (t, e) => (a.startOffset + (e * a.len) / 4) % a.len)),
              (s[t].startOffset = a.startOffset),
              (s[t].startOffsets = a.startOffsets.slice());
          });
        }
        h(s, 0, 1), h(p, 0, 1);
        {
          n && cancelAnimationFrame(n);
          let r = d["power3.out"],
            o = performance.now();
          a.classList.add("is-base-ready"),
            (n = requestAnimationFrame(function t(e) {
              var e = Math.min((e - o) / 1400, 1),
                a = r(e);
              h(s, a, 1), (n = e < 1 ? requestAnimationFrame(t) : null);
            }));
        }
        function h(t, e, a) {
          let o = Math.max(0, Math.min(1, e)),
            n = a * o;
          t.forEach((a) => {
            let r = (a.len * o) / 4;
            a.copies.forEach((t, e) => {
              m(t, a.startOffsets[e], r), (t.style.opacity = 0.001 < r ? "" + n : "0");
            });
          });
        }
        function r(t, r) {
          l && cancelAnimationFrame(l);
          let o = u,
            n = t,
            s = d[e.drawEase] || d["power3.out"],
            i = performance.now();
          l = requestAnimationFrame(function t(e) {
            var e = Math.min((e - i) / r, 1),
              a = o + (n - o) * s(e);
            (u = a), h(p, a, 1), (l = e < 1 ? requestAnimationFrame(t) : null);
          });
        }
        a.addEventListener("mouseenter", () => r(1, 3350)),
          a.addEventListener("focusin", () => r(1, 3350)),
          a.addEventListener("mouseleave", () => r(0, 1507.5)),
          a.addEventListener("focusout", () => r(0, 1507.5)),
          (a.__svgDrawBound = !0);
      }
    }
  });
}
