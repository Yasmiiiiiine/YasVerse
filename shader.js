/* YasVerse — shader WebGL animé (palette pastel romantique : Lavande nuage, Crème vanille, Rose poudré, Bleu bébé & Beurre) */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

  function frag(base, c1, c2, c3) {
    return [
      'precision mediump float;',
      'uniform vec2 u_res;uniform float u_t;uniform vec2 u_m;',
      'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
      ' return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}',
      'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}',
      'void main(){',
      ' vec2 uv=gl_FragCoord.xy/u_res;',
      ' vec2 p=uv*vec2(u_res.x/u_res.y,1.);',
      ' float t=u_t*.08;',
      ' vec2 q=p+t;',
      ' vec2 w=vec2(fbm(q*1.2+t),fbm(q*1.2-t));',
      ' q+=1.15*w;',
      ' q+=.55*vec2(fbm(q*1.65-t*.7),fbm(q*1.65+t*.7));',
      ' q=mix(q,q+(u_m-.5)*.75,.45);',
      ' float f1=fbm(q*1.35);',
      ' float f2=fbm(q*1.1+3.7);',
      ' float f3=fbm(q*.95+7.1);',
      ' vec3 col=' + base + ';',
      ' col=mix(col,' + c2 + ',smoothstep(.32,.66,f2)*.60);',
      ' col=mix(col,' + c1 + ',smoothstep(.40,.70,f1)*.42);',
      ' col=mix(col,' + c3 + ',smoothstep(.44,.75,f3)*.34);',
      ' float fold=1.-abs(f1*2.-1.);',
      ' col=mix(col,' + c1 + ',pow(fold,3.2)*.18);',
      ' gl_FragColor=vec4(col,1.);',
      '}'
    ].join('\n');
  }

  var PALETTES = {
    light: frag('vec3(.933,.941,.980)', 'vec3(.988,.890,.922)', 'vec3(1.000,.976,.941)', 'vec3(.824,.878,.973)'),
    contact: frag('vec3(.910,.918,.973)', 'vec3(.984,.871,.914)', 'vec3(.996,.965,.910)', 'vec3(.808,.851,.953)'),
    dark: frag('vec3(.161,.141,.224)', 'vec3(.616,.361,.482)', 'vec3(.267,.239,.388)', 'vec3(.337,.420,.588)'),
    night: frag('vec3(.137,.125,.188)', 'vec3(.616,.361,.482)', 'vec3(.267,.239,.388)', 'vec3(.337,.420,.588)')
  };

  function init(canvas) {
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false });
    if (!gl) { canvas.style.display = 'none'; return; }
    function sh(type, s) {
      var o = gl.createShader(type);
      gl.shaderSource(o, s); gl.compileShader(o);
      return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var prog = null, uRes, uT, uM;
    function link(name) {
      var fs = sh(gl.FRAGMENT_SHADER, PALETTES[name] || PALETTES.light);
      if (!vs || !fs) return false;
      var p = gl.createProgram();
      gl.attachShader(p, vs); gl.attachShader(p, fs); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
      if (prog) gl.deleteProgram(prog);
      prog = p; gl.useProgram(prog);
      var loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      uRes = gl.getUniformLocation(prog, 'u_res');
      uT = gl.getUniformLocation(prog, 'u_t');
      uM = gl.getUniformLocation(prog, 'u_m');
      return true;
    }
    if (!link(canvas.getAttribute('data-shader'))) { canvas.style.display = 'none'; return; }
    /* permet de changer de palette à chaud (mode clair / sombre) */
    canvas.yvSetPalette = function (name) { if (link(name) && reduced) frame(start); };

    var mx = .5, my = .5, tmx = .5, tmy = .5;
    var section = canvas.closest('section');
    if (section) {
      section.addEventListener('mousemove', function (e) {
        var r = section.getBoundingClientRect();
        tmx = (e.clientX - r.left) / r.width;
        tmy = 1 - (e.clientY - r.top) / r.height;
      }, { passive: true });
    }

    function resize() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var w = Math.max(1, Math.round(r.width * dpr));
      var hgt = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== hgt) {
        canvas.width = w; canvas.height = hgt;
        gl.viewport(0, 0, w, hgt);
      }
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    var start = performance.now();
    var visible = true, raf = 0;
    function frame(now) {
      raf = 0;
      mx += (tmx - mx) * .04;
      my += (tmy - my) * .04;
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uT, reduced ? 40 : (now - start) / 1000);
      gl.uniform2f(uM, mx, my);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible) raf = requestAnimationFrame(frame);
    }
    /* pause quand le fond n'est pas visible (économie de batterie) */
    if ('IntersectionObserver' in window && !reduced) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      }).observe(canvas);
    }
    if (reduced) { frame(start); } else { raf = requestAnimationFrame(frame); }
  }

  window.yvShader = init; /* réutilisé par la fenêtre de partage */
  document.querySelectorAll('[data-shader]').forEach(init);
})();
