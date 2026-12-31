/* =====================================
   TWT HOUSE CUP
   Magical Crystal Collection
   固定積分比例版本
===================================== */

document.addEventListener("DOMContentLoaded", function () {

  const cards = Array.from(
    document.querySelectorAll(".house-card")
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* 積分及動畫設定 */

  const SETTINGS = {

    scoreCap: 100000,

    maxFillRatio: 0.85,

    fillDuration: 8000,

    startDelay: 500,

    fallDurationMin: 700,

    fallDurationMax: 1200,

    pointsPerGem: 35,

    enableAmbientGlow: true

  };

  /* 四組寶石配色 */

  const palettes = {

    crimson: [
      "#8e171d",
      "#d43c42",
      "#f47778",
      "#ffb4a0"
    ],

    emerald: [
      "#075c46",
      "#13976e",
      "#43d9a0",
      "#b2ffe0"
    ],

    sapphire: [
      "#123b91",
      "#2873dc",
      "#65a7ff",
      "#c0dcff"
    ],

    amber: [
      "#98600a",
      "#dca521",
      "#ffd34f",
      "#fff0a0"
    ]

  };

  const formatter = new Intl.NumberFormat("zh-TW");

  /* =========================
     固定隨機數
  ========================= */

  function seededRandom(seed) {

    let value = seed >>> 0;

    return function () {

      value = (
        value * 1664525 + 1013904223
      ) >>> 0;

      return value / 4294967296;

    };

  }

  /* =========================
     分數增加動畫
  ========================= */

  function animateScore(element, target) {

    if (!element) return;

    if (reduceMotion) {

      element.textContent = formatter.format(target);

      return;

    }

    element.textContent = "0";

    const start =
      performance.now() + SETTINGS.startDelay;

    function update(now) {

      if (now < start) {

        requestAnimationFrame(update);

        return;

      }

      const progress = Math.min(

        (now - start) / SETTINGS.fillDuration,

        1

      );

      const eased =
        1 - Math.pow(1 - progress, 2);

      element.textContent = formatter.format(

        Math.round(target * eased)

      );

      if (progress < 1) {

        requestAnimationFrame(update);

      } else {

        element.textContent = formatter.format(target);

      }

    }

    requestAnimationFrame(update);

  }

  /* =========================
     建立立體寶石
  ========================= */

  function createGem(random, colors, index) {

    const gem = document.createElement("span");

    gem.className = "magic-gem";

    const size = 9 + random() * 6;

    const rotation = -35 + random() * 70;

    gem.style.setProperty(
      "--gem-size",
      size + "px"
    );

    gem.style.setProperty(
      "--gem-rotation",
      rotation + "deg"
    );

    gem.style.setProperty(
      "--gem-dark",
      colors[0]
    );

    gem.style.setProperty(
      "--gem-main",
      colors[1]
    );

    gem.style.setProperty(
      "--gem-light",
      colors[2]
    );

    gem.style.setProperty(
      "--gem-flash",
      colors[3]
    );

    gem.style.zIndex = index;

    return { gem, size, rotation };

  }

  /* =========================
     建立寶石堆
  ========================= */

  function buildGemPile(card, score, index, animate) {

    const glass = card.querySelector(".gem-glass");

    const pile = card.querySelector(".gem-pile");

    if (!glass || !pile) return;

    pile.replaceChildren();

    const colors =
      palettes[card.dataset.house] || palettes.sapphire;

    const random = seededRandom(

      2026 + index * 173 + score

    );

    const glassHeight = glass.clientHeight;

    const ratio = Math.min(

      score / SETTINGS.scoreCap,

      1

    );

    const availableHeight = Math.max(

      0,

      glassHeight - 24

    );

    const maxPileHeight = Math.min(

      glassHeight * SETTINGS.maxFillRatio,

      availableHeight

    );

    const targetHeight = score <= 0

      ? 0

      : Math.min(

          maxPileHeight,

          Math.max(8, ratio * maxPileHeight)

        );

    pile.style.height = targetHeight + "px";

    if (score <= 0 || targetHeight <= 0) return;

    const pileWidth = pile.clientWidth;

    if (pileWidth <= 0) return;

    const columns = Math.max(

      1,

      Math.floor(pileWidth / 14)

    );

    const rowHeight = 12;

    const rows = Math.max(

      1,

      Math.ceil(targetHeight / rowHeight)

    );

    const maxGems = Math.max(

      1,

      Math.ceil(score / SETTINGS.pointsPerGem)

    );

    const totalGems = Math.min(

      maxGems,

      columns * rows

    );

    const gems = [];

    /* 寶石排列 */

    for (let i = 0; i < totalGems; i++) {

      const item = createGem(random, colors, i);

      const { gem, size } = item;

      const row = Math.floor(i / columns);

      const column = i % columns;

      const stagger = row % 2 ? 0.25 : 0;

      const x = (

        (column + stagger + 0.5) / columns

      ) * pileWidth;

      const jitterX = (random() - 0.5) * 5;

      const jitterY = (random() - 0.5) * 3;

      const renderedSize = Math.min(

        size,

        pileWidth,

        targetHeight

      );

      gem.style.setProperty(

        "--gem-size",

        renderedSize + "px"

      );

      const minX = renderedSize / 2;

      gem.style.left = Math.max(

        minX,

        Math.min(
          pileWidth - minX,
          x + jitterX
        )

      ) + "px";

      gem.style.bottom = Math.max(

        0,

        Math.min(
          targetHeight - renderedSize,
          row * rowHeight + jitterY
        )

      ) + "px";

      pile.appendChild(gem);

      gems.push(item);

    }

    /* 減少動態設定 */

    if (

      reduceMotion ||

      !animate ||

      typeof Element.prototype.animate !== "function"

    ) return;

    /* =========================
       寶石逐顆掉落動畫
    ========================= */

    gems.forEach(function ({ gem, rotation }, i) {

      const progress = gems.length <= 1

        ? 0

        : i / (gems.length - 1);

      const delay =

        SETTINGS.startDelay +

        progress * SETTINGS.fillDuration;

      const duration =

        SETTINGS.fallDurationMin +

        random() * (

          SETTINGS.fallDurationMax -

          SETTINGS.fallDurationMin

        );

      const fallDistance =

        glassHeight -

        parseFloat(gem.style.bottom) +

        30;

      gem.animate(

        [

          {

            transform:
              `translate(-50%, ${-fallDistance}px) rotate(-90deg) scale(0.8)`,

            opacity: 0

          },

          {

            offset: 0.12,

            opacity: 1

          },

          {

            offset: 0.8,

            transform:
              "translate(-50%, 4px) rotate(10deg) scale(1.04)",

            opacity: 1

          },

          {

            offset: 0.92,

            transform:
              "translate(-50%, -3px) rotate(-4deg) scale(0.98)",

            opacity: 1

          },

          {

            transform:
              `translate(-50%, 0) rotate(${rotation}deg) scale(1)`,

            opacity: 1

          }

        ],

        {

          duration: duration,

          delay: delay,

          easing: "cubic-bezier(.25,.65,.35,1)",

          fill: "backwards"

        }

      );

      /* 落地後持續微光 */

      if (SETTINGS.enableAmbientGlow) {

        gem.animate(

          [

            { filter: "brightness(1)" },

            { filter: "brightness(1.22)" },

            { filter: "brightness(1)" }

          ],

          {

            duration: 4500 + random() * 4500,

            delay: delay + duration,

            iterations: Infinity,

            easing: "ease-in-out"

          }

        );

      }

    });

  }

  /* =========================
     讀取 HTML 積分設定
  ========================= */

  const scores = cards.map(function(card) {

    const source = typeof HOUSE_SCORES !== "undefined"

      ? HOUSE_SCORES[card.dataset.house]

      : card.dataset.score;

    const score = Math.max(

      0,

      Number(source) || 0

    );

    card.dataset.score = score;

    return score;

  });

  /* 初始化四組積分 */

  cards.forEach(function(card, index) {

    buildGemPile(

      card,

      scores[index],

      index,

      true

    );

    animateScore(

      card.querySelector(".score-number"),

      scores[index]

    );

  });

  /* 裝置轉向或視窗尺寸改變時，
     重新排列寶石，避免溢出 */

  let resizeTimer;

  window.addEventListener("resize", function() {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function() {

      cards.forEach(function(card, index) {

        buildGemPile(

          card,

          scores[index],

          index,

          false

        );

      });

    }, 180);

  });

});
