/* =========================================================
   DECOR.JS
   Sinh họa tiết trống đồng + hoa sen ngẫu nhiên (không dùng ảnh).
========================================================= */

(() => {
  "use strict";


  function rand(
    min,
    max
  ) {

    return (
      min +
      Math.random() *
      (max - min)
    );

  }


  function pick(
    list
  ) {

    return list[
      Math.floor(
        Math.random() *
        list.length
      )
    ];

  }


  function drumSvg(
    size
  ) {

    const id =
      `drum-${Math.random().toString(36).slice(2, 8)}`;


    return `
      <svg class="decor-drum" width="${size}" height="${size}" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="${id}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#d7b06a" stop-opacity="0.55"/>
            <stop offset="55%" stop-color="#c49a4e" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#b08a3c" stop-opacity="0.08"/>
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="94" fill="url(#${id})" stroke="#b08a3c" stroke-opacity="0.35" stroke-width="1.2"/>
        <circle cx="100" cy="100" r="78" fill="none" stroke="#b08a3c" stroke-opacity="0.28" stroke-width="1"/>
        <circle cx="100" cy="100" r="62" fill="none" stroke="#b08a3c" stroke-opacity="0.26" stroke-width="1"/>
        <circle cx="100" cy="100" r="46" fill="none" stroke="#b08a3c" stroke-opacity="0.24" stroke-width="1"/>
        <circle cx="100" cy="100" r="28" fill="none" stroke="#b08a3c" stroke-opacity="0.3" stroke-width="1.1"/>
        <circle cx="100" cy="100" r="8" fill="#c4a35a" fill-opacity="0.45"/>
        ${Array.from({ length: 16 }, (_, i) => {
          const a = (i * Math.PI) / 8;
          const x1 = 100 + Math.cos(a) * 14;
          const y1 = 100 + Math.sin(a) * 14;
          const x2 = 100 + Math.cos(a) * 40;
          const y2 = 100 + Math.sin(a) * 40;
          return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b08a3c" stroke-opacity="0.35" stroke-width="1.2" stroke-linecap="round"/>`;
        }).join("")}
        ${Array.from({ length: 8 }, (_, i) => {
          const rot = i * 45;
          return `<path d="M100 18c4 1.2 9 5 10 9-5-1.2-9-1.2-13 0 1.2-4 1.2-7.5 3-9z" fill="#8f6d35" fill-opacity="0.28" transform="rotate(${rot} 100 100)"/>`;
        }).join("")}
      </svg>
    `;

  }


  function lotusSvg(
    size
  ) {

    return `
      <svg class="decor-lotus" width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
        <g fill="#f7f7f2" stroke="#c9b48a" stroke-width="0.8" stroke-opacity="0.55">
          <ellipse cx="60" cy="62" rx="12" ry="28" transform="rotate(0 60 70)"/>
          <ellipse cx="60" cy="62" rx="12" ry="28" transform="rotate(30 60 70)"/>
          <ellipse cx="60" cy="62" rx="12" ry="28" transform="rotate(-30 60 70)"/>
          <ellipse cx="60" cy="62" rx="12" ry="28" transform="rotate(55 60 70)"/>
          <ellipse cx="60" cy="62" rx="12" ry="28" transform="rotate(-55 60 70)"/>
        </g>
        <circle cx="60" cy="72" r="7" fill="#e6c35c" fill-opacity="0.7"/>
        <ellipse cx="38" cy="86" rx="22" ry="10" fill="#6f8f57" fill-opacity="0.22"/>
        <ellipse cx="82" cy="90" rx="20" ry="9" fill="#6f8f57" fill-opacity="0.18"/>
      </svg>
    `;

  }


  function leafSvg(
    size
  ) {

    return `
      <svg class="decor-leaf" width="${size}" height="${size * 0.55}" viewBox="0 0 160 90" aria-hidden="true">
        <path d="M8 70 C40 10, 110 8, 152 34 C110 28, 58 42, 8 70 Z" fill="#6f8f57" fill-opacity="0.16"/>
        <path d="M20 66 C55 28, 105 24, 140 40" fill="none" stroke="#5f7a4a" stroke-opacity="0.25" stroke-width="1"/>
      </svg>
    `;

  }


  function place(
    html,
    style
  ) {

    const wrap =
      document.createElement(
        "div"
      );


    wrap.className =
      "decor-item";


    wrap.style.cssText =
      style;


    wrap.innerHTML =
      html;


    return wrap;

  }


  function buildBackdrop() {

    const root =
      document.getElementById(
        "siteBackdrop"
      );


    if (!root) {
      return;
    }


    root.innerHTML =
      "";


    const layer =
      document.createElement(
        "div"
      );


    layer.className =
      "decor-layer";


    /*
       1 trống đồng lớn giữa / lệch nhẹ
    */

    const mainSize =
      Math.round(
        rand(280, 460)
      );


    layer.appendChild(
      place(
        drumSvg(mainSize),
        `
          left:${rand(18, 58)}%;
          top:${rand(8, 42)}%;
          transform:translate(-50%,-50%) rotate(${rand(-18, 18)}deg);
          opacity:${rand(0.18, 0.34)};
        `
      )
    );


    /*
       1-2 trống nhỏ
    */

    const smallCount =
      pick([1, 2]);


    for (
      let i = 0;
      i < smallCount;
      i++
    ) {

      const size =
        Math.round(
          rand(120, 220)
        );


      layer.appendChild(
        place(
          drumSvg(size),
          `
            left:${rand(5, 90)}%;
            top:${rand(55, 92)}%;
            transform:translate(-50%,-50%) rotate(${rand(-30, 30)}deg);
            opacity:${rand(0.1, 0.22)};
          `
        )
      );

    }


    /*
       Hoa sen random góc
    */

    const lotusCount =
      pick([3, 4, 5]);


    for (
      let i = 0;
      i < lotusCount;
      i++
    ) {

      const size =
        Math.round(
          rand(90, 170)
        );


      layer.appendChild(
        place(
          lotusSvg(size),
          `
            left:${rand(2, 88)}%;
            top:${rand(55, 90)}%;
            transform:translate(-10%,-10%) rotate(${rand(-20, 20)}deg);
            opacity:${rand(0.35, 0.7)};
          `
        )
      );

    }


    /*
       Lá trang trí trên
    */

    const leafCount =
      pick([2, 3]);


    for (
      let i = 0;
      i < leafCount;
      i++
    ) {

      const size =
        Math.round(
          rand(140, 220)
        );


      layer.appendChild(
        place(
          leafSvg(size),
          `
            left:${i === 0 ? rand(0, 18) : rand(70, 92)}%;
            top:${rand(0, 18)}%;
            transform:rotate(${rand(-25, 25)}deg);
            opacity:${rand(0.45, 0.8)};
          `
        )
      );

    }


    root.appendChild(
      layer
    );

  }


  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      buildBackdrop,
      {
        once: true
      }
    );

  }

  else {

    buildBackdrop();

  }


  window.TuviDecor = {
    rebuild:
      buildBackdrop
  };

})();
