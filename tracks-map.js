/* =====================================
   TWT TRACKS
   魔法足跡互動地圖

   地圖座標已固定
   請勿任意修改區塊資料
===================================== */

(function () {

  "use strict";

  const REGIONS = {

    "taipei": ["臺北", "Taipei", [786, 200], "sBiaBRAADAwMBygcEAcWFgAcJygAFBAUHR4bFw8AExALCxcEITEEExMTHiUQACgn"],

    "new-taipei": ["新北", "New Taipei", [748, 236], "/BbiAzAgDAseLgMkCgEUHAgHEAwiJg8QCAw7LAccFBgDDBAQABgKChQPGBgYGywYEhkTEwQPKBsHFxIRHBggBxQQHBMQEAgHDAwMBx4iFxgAECggExwuEggHHAgWIhESCwsPEAsHGxwTAxMUHwcXHB8ICTYREhsIDQ4ECDUyEwctJgAQGRoXAwsMEwcXHCUWAzwQFBESCwMPEA8AGygjBB0dBAcRASUtABcLDwQPGBMEEyk1MwsxMQQjFxccKw8rBBMSERgQCAcQBAIRHB8ACxM3KR0XACklBxsaGSwEGB8UBAYVJB8LDzAnBAsHBz45DAQUExAIFBM="],

    "hsinchu": ["新竹", "Hsinchu", [602, 361], "oBHGBzgUFhYIGAUmGBQkCBgcHAQSEgwQACAcGA0aKA8MCCgAQjILGBwUACQYGAAcExgAODAgAiYgABwcHAsaGgAcLyQAFBc0KyAHEAgIERIvIA8HFwgVFQQfLzMGDR8EEwcbDFMPOywdHQQPDw8gFwAbDx8MHxsbByMNDSMHEREfKwQfGQEdGQgbEhEQDBQAJikLCwQTEydDNyAbDCMYGw8XEhEMDA4JBB8UEwsLEhE="],

    "hsinchu-city": ["新竹市", "Hsinchu City", [529, 328], "sBCuCRAQDAcaGgMIGBAEFAsMDBApMhcPIyAXAx0ZGikQCBYVEx8UEwcHFhk="],

    "miaoli": ["苗栗", "Miaoli", [515, 443], "5A/GCiAIICQkCBISAxQkLAMQCgoIBxgIHh4IIBgYByQQIAAQIxgOLhQQEAsICDArGAwsBEgDPkoAIBMUBBApKhcDKzQXAw8IPzwXAyMgHwsbIyMIGw8PDBcAFRYDDAwUIRoTBBMPGxQXFxcQHwQhHQQLDQ0TABERCRk7GxERCAcfHwwPEQYTCxERCA8PDxgbAxcgGwcHHB8UMyAnBws0NwsPBAcSEQ4GAxceHRQEGBMQEBQPCAQCHRwbBwcmJQ=="],

    "taichung": ["臺中", "Taichung", [511, 544], "6AyuDhAEEhIDDERAAwwKDjgYFiIiDhISABAeFiADEA8cGBwTHBAqGQsXGhkUBBgXGAwgBxYWAg4QABgYKCcgBBgfOCcMCBADAg0iIRAIKB8BERIRFAQIByAMFA8eIgEWEAgUAxQcHAwYAxwTEhIAFBAUCwwIFCUuFQoLHAwQVVIjDx8ICwsnFAsLIwAXHCcDNyALAy8cGygfAxccCwcHCAsDFRYEDDEuHxcbGBsADSIhGhMHHxgTExMMFwcNDggIBwwIIBUWGwgfGBcTHwwbHxsIHSkIExsXBBcHC0EdJSkAGxkVDwAREQQPGxMEFyQjDxswHwMXWKsBExcaIQ4BAAsSEQ=="],

    "changhua": ["彰化", "Changhua", [363, 656], "rAvSEVZGACQODjwgDAMSEggQAxQUGAQgCzAkKAMkCBAnLARICwwICAcoGhYQBxIWLSI/DycADw9vAwsLEwQXGw8EBwcvCCsLLxAjEx8DERE0MwMLEA8EGwcXHBMkMwMPICMEHxQTBwcIFxYVEAgMCxICCBsLCxATFyMWFSAEChkeIQ=="],

    "nantou": ["南投", "Nantou", [541, 699], "mBTyEAwMIAsYBAwMGAMSEgcMCBgVGhMDFyAdCggYCxgmEhYeDzQvJAgkIyQHMBAQBwwMDAcIBAwTFAckCCgrPABUKzQcHAckEBwXIAwcDxgAIEk6CwcJCg8YCBgZJhcDHxQbBykyEBwdHg8DFxgREQQHIRUzBBMPHwAPDyMYExMPACEtBCMTHwg/HxcRJR8gExsvFCMXEwghIQALFBMAGw8TBAsoJx8nABMoJwkVDwglHQwbBwcQDwsPABsIBwcPLCsLEwQvGyMWFRgDFBQUCBQHHBgYBxQbDAQaDQcjDAsHCxYVEAgUBxQUJBscCDA3GAMUEwwAFBQQADxPCAgcABQbJAAGFTIlIAM0HxwIJBsYABQMIBM="],

    "yunlin": ["雲林", "Yunlin", [327, 760], "7Aj2FUAQDAw4D0QMDAcgBBgYFAAMDCQHIBAsAxgQVAwSEgAUGBgjPBAgABAPFAQ0IgEQEAwLHAQcDxYaHxgEEBESEwQLBxMMBwcTCBMbNwMLCA8PKwQVFQQLKR0nDCsHHxQXIDcAHyAXCy88Gw8FGh0aGxMBHiEaEwQPDxcEGRkIIxsnEBcPExIRDgIHCyAfCwsDGxIRGAQeGScbCAcHCyQjDxcWFRYBEycmIQwEIBc="],

    "chiayi": ["嘉義", "Chiayi", [372, 853], "5AquGFQAJBASEgIWKAQQEBgLKAAUHBQEJAsYCBgHAhVCNSIiAAwgFAs4GCgHJBQUABAWAhAQMA8WFi06DwAdGgAYKToPABMcW0AbJB8EFwsJCgQYCyAMEBkaHwsjHx8oGw8PBBUVDCcfHwALDAsAFxQTAA83MwgbMSUzEBcXEwATGBcDFxwfCxccIwAREggUOzAAFBESIxgXBxMfJwcPDBkZAwseJRQUCgUHBwgPLC8AFxUBEREDExATFxcUJx8bGhkwHCgDLCMgAwYVEhEQCBgDEhkDCxIRHAgkHzAENDM="],

    "tainan": ["臺南", "Tainan", [301, 967], "oAr6GhwcLA8QDAgDKiYLHEA8ExgLKAQQHBwLFAQcPhIgI0JCIzQrKAQMERINAQwcFRYTBBsgFwQfKAsAPToUIElOCwgXBwUWERILAxMQFwQTDwcIExMPABcUExsXBB8XLzcPCwcELS0EBwkJGwcTFw8IOTkUJwMHEhEcAwwMCg0DMxMbEBMHBxIRFAQCERAPCxscIxsfJBcHCyIdICgwAF5ZBxMeHSgDFBcgCBwbGAQUFw=="],

    "kaohsiung": ["高雄", "Kaohsiung", [402, 1031], "rBC2GjQQMjIIEAMYERIRAg80FhYUBzIqITYXBBMUHwMCDgsQPSYFGhMUAxwIDBMUDywAGAwUK1gEMAgIOzwAFAsQABAMDAcQCCg4MBkWExMTAx8gRzcnBCMgGxszABsgLwwjNCMDFxAjFyEmAxAICBMsDBgHGAwQFxQEGB8oCBwLKBQUCxwAFAwQMzwIDAcYECgZIgcHEwgXEwcEFRUIEwsLCAsTExQbGQoXAxERBAsLDwMjFQkLDCU9NCcDBxwnCQkHBBMXDwghJQwLAxs3SygrDQELDBEREBMLEwwTGRIVFQgXEx86MRQUGAQUGCAPHAwQAxQQPA8cIxAQFhEEEzwvFyMMD0IxEABISx4JAxtAOwQbKCcIIwwLABMLCxATAwsWFQgIEAcoBAERFhUMACwvJAsBDRIREgEIFxQTBw8WGRgTEAAcIxgEDAsoBw=="],

    "pingtung": ["屏東", "Pingtung", [422, 1227], "/A3CISgULDQSBQMPHhkcHAgDEhILEAgUNCwEEBccCDwpIhsEQUIEIB8cCCQbIAAUCwwAHBggABQMEAMQDBQLHCQwABQVFhkCAxAMGBMgDBgsIBM0GCAMLCIWFAcmHgssEBQPFAgIBxQQIBMUCBAHEBQYL0QKDgwLFhY5MhMAARY1KhUZCAchDS9IEREMDwATDw8ICyUVFRkSERAQAREkFx8fFEsTGwwPExMIBwMLFyMIDwsPCAsLFycfDA8fHwgHAxcJBQsIFRUAGyMjBAdNOQ8DDwwVFQgHBQkLBw8IGRkIBwMXEQIZIRAbFycIBwAbIBsMFw8TECcTGwwjBxsYFwQjGBcDIwsTGCsHHy4pHBQoDwwMDAMkNzADHCMoAyQcFAMUFxQH"],

    "yilan": ["宜蘭", "Yilan", [764, 406], "/BmWCBoSEyAEEBckBAwXGBAUExQICA8QCAwHGAgICwwAFAgYGBgPGBQcCxAUFAMQGCQHEBQgCwwMEA8QCBAHDAgIAxAUGA8QCAwPGAQQNSYBEhESBwcJCgwUExQUGA8QByA9NhMTEwQTExsEExMLAAISQTo7JxsDCwgjFx8MFRUIDxEJHxgXACMjEwQLBxERBAsTHyAbAxNANwMLEA8AGywfCBMHGxoVFAgYBxIVAxMULw8jIh0UBBwnLhEPHwQrRj00AFBLEAQgHwgEFiUSERAEHB8="],

    "hualien": ["花蓮", "Hualien", [675, 736], "+BeWDwgIIAAUFBQDGBgcDxwQEhIADCckCygMEBESDQkEEA8UCBgLEBESBwcXGBEJCCwXFAAMGBwEGCEyIQYQLB8UKDAHDBAQBxgMEE9gAgYMCxISBygLDABEJzwMDA8YCAgLNAgMHywIFAsMBBQXGAwMJzQgLB8kDBQjLBAQBwwMDAQkISYHAw8QFwsLBDE2AzQQHCc0AEAXHAMoFxgLGAgUFxwDNAgUGSIXCxcQEx8TCA8LDwQdHQgjGSkLCA8HExQTBxsjFwRBMQAbDAsXHwM/JRkTCBkZDAsLDxodFgkLQxIREAQSDQAPCwsEDzItIAQYDwgIFAMOHQsXEBMWFQwIMCcMAA4ZCw8UHw8TGBsAEwsLABcMDx8fKCMIHwcTCAcDEyxHBxsEKyAfCzMLCwwfAwskIwcXMCMQNwATOycMEwcLQjUaAQQXBw8UEw8XNC8HFwgTOCsEIxodEAMUFDQDEBAQABQYHAgKCQMHNjk="],

    "taitung": ["臺東", "Taitung", [550, 1078], "6BXeGhwMDAMSGg8UABgTGAcgDxAUGCMsCBQbOBcYCAgXKAwYBxAIDBsUFCAjMAgQDxgMFBESEwMRDgwMABAbFBs4CAwnKAgcCwwHJCskCAgPFCsgCBAREiEJDBQbIBQUAxQPEAQQTU4LAAEOPT4LCBcDDQ4MDB8YCBQPEAQYGyAMEDc0BBQbIARAKzwQFBsgCAgvTAgICxAMHAsMDAwTFAAYFRIfFwsEKUEEJwwPKyMATxIREAQSFQcHBAsfHwMTDA8LGwgHK1coRwcjIBsAI05JDAMICC4dCw8EEw8PHB8AGzcvCBsHDwwPOzcAQwcHDB8gEwMPIBcLGwAfFBsUOwcrDA8AExgXAycmOSATCAQoKxgDOB8aHgRAHh4wBBggHAwYExQEIjIPIAYGNBgUAxgcOAMWIQcLCAcLCwwLCwsgIwMjGBcDFyQzBEcsLw8bAx9CTQ=="],

    "taoyuan": ["桃園", "Taoyuan", [610, 233], "vBHQByxLQFNUK1wXKCNIJAsYJCA0IBg4HCQTID8MF0ALNCg4IBQMKDgMBCwYKCM0GwAPPzMDLxcXMzMHDygrCxcjGwsHKycPIycrDBcvJwA="]

  };


  /* =====================================
     還原原始地圖座標
     請勿修改
  ===================================== */

  function decodePath(encoded) {

    const bytes = atob(encoded);

    let i = 0;
    let x = 0;
    let y = 0;

    const points = [];

    function read() {

      let n = 0;
      let shift = 0;
      let b;

      do {

        b = bytes.charCodeAt(i++);

        n |= (b & 127) << shift;

        shift += 7;

      } while (b & 128);

      return (n & 1)
        ? -(n + 1) / 2
        : n / 2;

    }

    while (i < bytes.length) {

      x += read();
      y += read();

      points.push(
        (x / 2) + "," + (y / 2)
      );

    }

    return "M" + points.join(" L") + " Z";

  }


  /* =====================================
     初始化地圖
  ===================================== */

  const NS = "http://www.w3.org/2000/svg";

  const regionLayer =
    document.getElementById("map-regions");

  const starLayer =
    document.getElementById("map-stars");

  const register =
    document.getElementById("register");

  const choices =
    document.querySelector(".region-choices");

  const shapes = [];

  if (
    !regionLayer ||
    !starLayer ||
    !register ||
    !choices
  ) {

    return;

  }


  /* =====================================
     讀取縣市活動紀錄
     自動依日期由新到舊排列
  ===================================== */

  function recordsFor(id) {

    const items =
      Array.isArray(TRACKS_EVENTS[id])
        ? TRACKS_EVENTS[id]
        : [];

    return items.slice().sort(
      (a, b) => b[0].localeCompare(a[0])
    );

  }


  /* =====================================
     展開縣市足跡名錄
  ===================================== */

  function openRegion(id) {

    const region = REGIONS[id];

    if (!region) return;

    const records = recordsFor(id);


    /* 更新地圖選取狀態 */

    shapes.forEach(shape => {

      const active =
        shape.dataset.id === id;

      shape.classList.toggle(
        "selected",
        active
      );

      shape.setAttribute(
        "aria-pressed",
        String(active)
      );

    });


    /* 更新縣市快捷列 */

    choices.querySelectorAll("button")
      .forEach(button => {

        button.setAttribute(

          "aria-pressed",

          String(button.dataset.id === id)

        );

      });


    /* 清除舊活動名錄 */

    register.replaceChildren();


    /* 英文縣市名稱 */

    const heading =
      document.createElement("h2");

    heading.textContent = region[1];


    /* 中文縣市名稱與活動數量 */

    const subtitle =
      document.createElement("p");

    subtitle.className = "subtitle";

    subtitle.textContent =

      region[0] +
      "・" +
      records.length +
      " 筆足跡";

    register.append(
      heading,
      subtitle
    );


    /* 尚未探索的縣市 */

    if (!records.length) {

      const empty =
        document.createElement("p");

      empty.className = "empty";

      empty.textContent =
        "此處仍等待第一頁故事被寫下。";

      register.append(empty);

    }


    /* 建立活動連結 */

    records.forEach(

      ([date, title, url, major]) => {

        const entry =
          document.createElement("a");

        entry.className = "record";

        entry.href = url;


        const details =
          document.createElement("div");


        const label =
          document.createElement("small");

        label.textContent =

          (major ? "★ " : "") + title;


        const time =
          document.createElement("time");

        time.textContent = date;

        details.append(
          label,
          time
        );


        const arrow =
          document.createElement("span");

        arrow.className = "entry";

        arrow.textContent = "View Entry →";


        entry.append(
          details,
          arrow
        );

        register.append(entry);

      }

    );


    /* 自動捲動至活動名錄 */

    register.scrollIntoView({

      behavior:

        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches

          ? "auto"

          : "smooth",

      block: "start"

    });

  }


  /* =====================================
     建立所有地圖縣市區塊
  ===================================== */

  Object.entries(REGIONS).forEach(

    ([id, region]) => {

      const records = recordsFor(id);

      const shape =
        document.createElementNS(
          NS,
          "path"
        );


      /* 地圖輪廓 */

      shape.setAttribute(

        "d",

        decodePath(region[3])

      );


      /* 有活動紀錄就自動點亮 */

      shape.setAttribute(

        "class",

        records.length

          ? "region visited"

          : "region"

      );


      /* 互動設定 */

      shape.setAttribute(
        "role",
        "button"
      );

      shape.setAttribute(
        "tabindex",
        "0"
      );

      shape.dataset.id = id;

      shape.setAttribute(

        "aria-label",

        region[0] +
        "，" +
        records.length +
        " 筆紀錄"

      );

      shape.setAttribute(
        "aria-pressed",
        "false"
      );


      /* 點擊縣市 */

      shape.addEventListener(

        "click",

        () => openRegion(id)

      );


      /* 鍵盤操作 */

      shape.addEventListener(

        "keydown",

        event => {

          if (
            event.key === "Enter" ||
            event.key === " "
          ) {

            event.preventDefault();

            openRegion(id);

          }

        }

      );


      shapes.push(shape);

      regionLayer.append(shape);


      /* =====================================
         正式聚會金色星芒

         只要存在一筆 true 的活動
         該縣市便會自動顯示星星
      ===================================== */

      if (

        records.some(

          record => record[3] === true

        )

      ) {

        const star =
          document.createElementNS(
            NS,
            "text"
          );

        star.setAttribute(
          "x",
          region[2][0]
        );

        star.setAttribute(
          "y",
          region[2][1]
        );

        star.setAttribute(
          "class",
          "map-marker"
        );

        star.textContent = "★";

        starLayer.append(star);

      }

    }

  );


  /* =====================================
     建立已探索縣市快捷列

     方便手機使用者選取較小的區域
  ===================================== */

  Object.keys(TRACKS_EVENTS).forEach(

    id => {

      if (
        !REGIONS[id] ||
        !recordsFor(id).length
      ) {

        return;

      }

      const button =
        document.createElement("button");

      button.type = "button";

      button.dataset.id = id;

      button.textContent =
        REGIONS[id][0];

      button.setAttribute(
        "aria-pressed",
        "false"
      );

      button.addEventListener(

        "click",

        () => openRegion(id)

      );

      choices.append(button);

    }

  );

})();
