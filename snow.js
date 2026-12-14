/* ==========================================================================
   snow.js // 三层景深冬日斜向落雪 + 屏幕底部双层交错动态积雪坡引擎
   特性：
     1. 82 粒三层景深落雪（远景细雪 / 中景冰蓝微光清雪 / 近景柔焦大雪斑）
     2. 底部双层正弦交错柔和雪坡（后层冷霜蓝白 28~42px / 前层清透雪白 18~30px + 1.5px 冰白高光脊线）
     3. 落雪触碰雪坡表面自然消融汇入，积雪随时间极缓慢微增，总高度严格上限 <= 45px
     4. 移动端 (< 768px) 自动抬升基准线至底部固定导航栏顶边；SNOW: OFF 平滑联动淡出
   ========================================================================== */
(function () {
  var STORAGE_KEY = "cet_atelier_snow_enabled_v1";

  var FAR_COUNT = 44;
  var MID_COUNT = 31;
  var NEAR_COUNT = 7;
  var MAX_TOTAL_DRIFT_HEIGHT = 45; // 严格高度上限，绝不遮挡正文与按钮
  var MAX_ACCUM_BONUS = 3.6;

  var canvas = null;
  var ctx = null;
  var enabled = true;
  var fadeAlpha = 1; // 0 ~ 1 全局平滑淡入淡出系数
  var rafId = null;
  var width = 0;
  var height = 0;
  var dpr = 1;
  var particles = [];

  var driftWaveTime = 0;
  var accumBonus = 0; // 雪花融入后极其缓慢增长的微增厚度 (0 ~ 3.6px)

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw === "false") return false;
      if (raw === "true") return true;
    } catch (e) {}
    return true;
  }

  function saveState(val) {
    try {
      localStorage.setItem(STORAGE_KEY, val ? "true" : "false");
    } catch (e) {}
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  // 计算积雪基准线：手机端 (< 768px) 自动抬高至底部固定导航栏顶边
  function getGroundBaseY() {
    if (width < 768) {
      var mobNav = document.getElementById("mobileNav");
      var navH = mobNav && mobNav.offsetHeight ? mobNav.offsetHeight : 56;
      return Math.max(0, height - navH);
    }
    return height;
  }

  // 后层雪坡高度函数（约 28px ~ 42px，叠加微增后严格 <= 45px）
  function getBackDriftHeight(x) {
    var wave =
      33.5 +
      Math.sin(x * 0.0036 + driftWaveTime * 0.4) * 4.4 +
      Math.sin(x * 0.0082 - 1.15) * 2.3 +
      Math.cos(x * 0.0018 + 0.7) * 1.6 +
      accumBonus;
    return Math.min(MAX_TOTAL_DRIFT_HEIGHT, Math.max(26, wave));
  }

  // 前层雪坡高度函数（与后层错峰交叠，约 18px ~ 30px）
  function getFrontDriftHeight(x) {
    var wave =
      22.5 +
      Math.sin(x * 0.0045 + 2.25 - driftWaveTime * 0.3) * 3.8 +
      Math.cos(x * 0.0098 + 0.85) * 1.9 +
      Math.sin(x * 0.0021 + 3.3) * 1.4 +
      accumBonus * 0.78;
    return Math.min(34, Math.max(17, wave));
  }

  function respawnAtSky(p) {
    p.melting = false;
    p.meltFactor = 1;
    if (Math.random() < 0.78) {
      p.x = rand(-30, width);
      p.y = -p.r - rand(2, 26);
    } else {
      p.x = -p.r - rand(2, 18);
      p.y = rand(0, getGroundBaseY() * 0.72);
    }
  }

  function createParticle(layer, randomY) {
    var w = width || window.innerWidth;
    var groundY = getGroundBaseY() || window.innerHeight;
    var p = {
      layer: layer,
      x: Math.random() * (w + 60) - 30,
      y: randomY ? Math.random() * Math.max(80, groundY - 30) : -rand(10, 70),
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: rand(0.008, 0.02),
      swayAmp: 0.12,
      melting: false,
      meltFactor: 1
    };

    if (layer === "far") {
      p.r = rand(1.5, 2.5);
      p.alpha = 0.55;
      p.vx = rand(0.24, 0.46);
      p.vy = rand(0.46, 0.82);
      p.swayAmp = rand(0.08, 0.16);
    } else if (layer === "mid") {
      p.r = rand(2.5, 4.0);
      p.alpha = 0.85;
      p.vx = rand(0.40, 0.74);
      p.vy = rand(0.82, 1.32);
      p.swayAmp = rand(0.14, 0.26);
    } else {
      p.r = rand(5.0, 8.0);
      p.alpha = rand(0.62, 0.78);
      p.vx = rand(0.64, 1.06);
      p.vy = rand(1.26, 1.84);
      p.swayAmp = rand(0.22, 0.38);
    }
    return p;
  }

  function buildParticles() {
    particles = [];
    var i;
    for (i = 0; i < FAR_COUNT; i++) {
      particles.push(createParticle("far", true));
    }
    for (i = 0; i < MID_COUNT; i++) {
      particles.push(createParticle("mid", true));
    }
    for (i = 0; i < NEAR_COUNT; i++) {
      particles.push(createParticle("near", true));
    }
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  // 使用二次贝塞尔中点插值绘制平滑无锯齿雪坡路径
  function traceSmoothCrestPath(heightFn, groundY) {
    var step = 12;
    var pts = [];
    for (var x = 0; x <= width; x += step) {
      pts.push({ x: x, y: groundY - heightFn(x) });
    }
    if (pts[pts.length - 1].x < width) {
      pts.push({ x: width, y: groundY - heightFn(width) });
    }

    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 0; i < pts.length - 1; i++) {
      var midX = (pts[i].x + pts[i + 1].x) * 0.5;
      var midY = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }
    var last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
  }

  function drawSnowDrifts(groundY) {
    if (groundY <= 40 || width <= 0) return;

    ctx.save();
    ctx.shadowBlur = 0;

    // 1. 绘制后层雪坡：半透明冷霜蓝白 rgba(224, 236, 246, 0.55)
    ctx.beginPath();
    traceSmoothCrestPath(getBackDriftHeight, groundY);
    ctx.lineTo(width, groundY);
    ctx.lineTo(0, groundY);
    ctx.closePath();
    ctx.fillStyle = "rgba(224, 236, 246, " + (0.55 * fadeAlpha).toFixed(3) + ")";
    ctx.fill();

    // 2. 绘制前层雪坡：清透雪白纵向渐变
    var frontGrad = ctx.createLinearGradient(0, groundY - 34, 0, groundY);
    frontGrad.addColorStop(0, "rgba(246, 250, 254, " + (0.90 * fadeAlpha).toFixed(3) + ")");
    frontGrad.addColorStop(1, "rgba(214, 228, 240, " + (0.75 * fadeAlpha).toFixed(3) + ")");

    ctx.beginPath();
    traceSmoothCrestPath(getFrontDriftHeight, groundY);
    ctx.lineTo(width, groundY);
    ctx.lineTo(0, groundY);
    ctx.closePath();
    ctx.fillStyle = frontGrad;
    ctx.fill();

    // 3. 勾勒前层雪坡顶部 1.5px 柔和冰白高光轮廓线
    ctx.beginPath();
    traceSmoothCrestPath(getFrontDriftHeight, groundY);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(255, 255, 255, " + (0.92 * fadeAlpha).toFixed(3) + ")";
    ctx.shadowBlur = 3;
    ctx.shadowColor = "rgba(255, 255, 255, " + (0.65 * fadeAlpha).toFixed(3) + ")";
    ctx.stroke();

    ctx.restore();
  }

  function tick() {
    if (!ctx) return;

    // 平滑淡入淡出过渡（与 CSS 0.5s ease 同步）
    var targetFade = enabled ? 1 : 0;
    if (Math.abs(fadeAlpha - targetFade) > 0.004) {
      fadeAlpha += (targetFade - fadeAlpha) * 0.075;
    } else {
      fadeAlpha = targetFade;
    }

    ctx.clearRect(0, 0, width, height);

    if (fadeAlpha <= 0.004 && !enabled) {
      rafId = null;
      return;
    }

    driftWaveTime += 0.0035;
    var groundY = getGroundBaseY();
    var currentShadowMode = false;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      if (p.melting) {
        // 触碰雪坡后自然缓慢消融汇入雪层
        p.meltFactor -= 0.065;
        p.x += p.vx * 0.15;
        p.y += 0.08;
        if (p.meltFactor <= 0) {
          respawnAtSky(p);
          continue;
        }
      } else {
        p.phase += p.phaseSpeed;
        p.x += p.vx + Math.sin(p.phase) * p.swayAmp;
        p.y += p.vy;

        if (p.x > width + p.r * 2 + 12) {
          respawnAtSky(p);
          continue;
        }

        // 检测雪花是否触碰到当前横坐标处的雪坡表面
        var surfaceH = Math.max(
          getFrontDriftHeight(p.x),
          getBackDriftHeight(p.x) * (p.layer === "far" ? 0.95 : 0.84)
        );
        var surfaceY = groundY - surfaceH;

        if (p.y + p.r * 0.35 >= surfaceY) {
          p.y = surfaceY;
          p.melting = true;
          p.meltFactor = 0.92;
          if (accumBonus < MAX_ACCUM_BONUS) {
            accumBonus = Math.min(MAX_ACCUM_BONUS, accumBonus + 0.007);
          }
        }
      }

      var a = p.alpha * fadeAlpha * p.meltFactor;
      if (a <= 0.005) continue;

      if (p.layer === "far") {
        if (currentShadowMode) {
          ctx.shadowBlur = 0;
          currentShadowMode = false;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.meltFactor, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, " + a.toFixed(3) + ")";
        ctx.fill();
      } else if (p.layer === "mid") {
        if (!currentShadowMode) {
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(180, 210, 235, " + (0.8 * fadeAlpha).toFixed(3) + ")";
          currentShadowMode = true;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.35 + 0.65 * p.meltFactor), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, " + a.toFixed(3) + ")";
        ctx.fill();
      } else {
        if (currentShadowMode) {
          ctx.shadowBlur = 0;
          currentShadowMode = false;
        }
        var rad = p.r * (0.4 + 0.6 * p.meltFactor);
        var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
        grad.addColorStop(0, "rgba(255, 255, 255, " + a.toFixed(3) + ")");
        grad.addColorStop(0.45, "rgba(240, 248, 255, " + (a * 0.46).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(215, 234, 248, 0)");

        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    }

    if (currentShadowMode) {
      ctx.shadowBlur = 0;
    }

    // 绘制底部双层柔和积雪坡（置于飘落雪花前端形成自然落入感）
    drawSnowDrifts(groundY);

    rafId = window.requestAnimationFrame(tick);
  }

  function ensureLoopRunning() {
    if (document.hidden) return;
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function syncUiState() {
    var btn = document.getElementById("snowToggleBtn");
    if (btn) {
      btn.textContent = enabled ? "SNOW: ON" : "SNOW: OFF";
    }
    if (document.body) {
      document.body.classList.toggle("snow-off", !enabled);
    }
  }

  function toggle() {
    enabled = !enabled;
    saveState(enabled);
    syncUiState();
    ensureLoopRunning();
    return enabled;
  }

  function init() {
    canvas = document.getElementById("snowCanvas");
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    enabled = loadState();
    fadeAlpha = enabled ? 1 : 0;

    resize();
    buildParticles();
    syncUiState();

    var btn = document.getElementById("snowToggleBtn");
    if (btn) {
      btn.addEventListener("click", toggle);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (enabled || fadeAlpha > 0.01) {
        ensureLoopRunning();
      }
    });

    if (enabled) {
      ensureLoopRunning();
    }
  }

  window.CET_SNOW = {
    init: init,
    toggle: toggle,
    isEnabled: function () {
      return enabled;
    }
  };
})();
