$(window).on("load", function() {
  $("#loading-screen").fadeOut(750);
  console.log("Page Loaded");
});

const rooms = ["office", "bedroom", "kitchen", "exit"];

let ITEM_CONFIG = {};

$(document).ready(function() {
    $.getJSON('getGameConfig.php', function(data) {
        ITEM_CONFIG = data;
        console.log('Loaded ITEM_CONFIG:', ITEM_CONFIG);
    }).fail(function(err){
        console.error("Failed to load game config", err);
    });
});

// const ITEM_CONFIG = {
//   "item-fire2": { requires: "item-fire1", removeItems: ["item-fire1", "item-fire2"], animation: "item-fire1 1s linear" },
//   "item-candle1": { requires: "item-pocketligher1", changeImage: { target: "item-candle1", src: "graphics/rooms/bedroom/candle2.png" }, removeItems: ["item-pocketligher1"] },
//   "item-door1": { requires: "item-key1", changeImage: { target: "item-door1", src: "graphics/rooms/exit/door.jpg" }, removeItems: ["item-key1"], clickEvent: { target: "item-door1", fn: () => createNewWindow('Кодът за излизане от стаята:', 'keypad', 'graphics/rooms/exit/keypad.svg') } },
//   "item-lamp1": { requires: "item-lightbulb1", changeRoomStyle: { target: "bedroom", style: "brightness(100%)" }, removeItems: ["item-lightbulb1"] },
//   "item-bed1": { requires: "item-teddy1", changeImage: { target: "item-bed1", src: "graphics/rooms/bedroom/bed-teddy.png" }, removeItems: ["item-teddy1"], clickEvent: { target: "item-bed1", fn: () => createNewWindow('Леглото', 'image', 'graphics/rooms/bedroom/bed-teddy-zoom.png') } },
//   "item-flower1": { requires: "item-wateringcan1", changeImage: { target: "item-flower1", src: "graphics/rooms/office/flower2.png" }, removeItems: ["item-wateringcan1"] },
//   "item-fruitbowl1": { requires: "item-apple1", removeItems: ["item-apple1"], fruitBowl: true }
// };

function getCurrentRoom() {
  return rooms.find(r => document.getElementById(r).style.display === "block") || null;
}

function getCurrentRoomIndex() {
  return rooms.findIndex(r => document.getElementById(r).style.display === "block");
}

function showRoom(roomName) {
  rooms.forEach(r => document.getElementById(r).style.display = "none"); // hide rooms
  document.getElementById(roomName).style.display = "block"; // show selected room
  document.getElementById('puzzleWindowContainer').innerHTML = ''; // clear puzzle window
  console.log("We are in the " + roomName);
}

function nextRoom() {
    let currentIndex = getCurrentRoomIndex();
    if (currentIndex === -1) return console.log("Room not found");
    let nextIndex = (currentIndex + 1) % rooms.length;
    showRoom(rooms[nextIndex]);
}

function lastRoom() {
    let currentIndex = getCurrentRoomIndex();
    if (currentIndex === -1) return console.log("Room not found");
    let prevIndex = (currentIndex - 1 + rooms.length) % rooms.length;
    showRoom(rooms[prevIndex]);
}

function toggleBackpack() { 
  var backpack = document.getElementById('backpack');
  var item = event.target.id;
  if(event.target.parentNode.id != "backpack")
  {
    document.getElementById(item).style.position = "static";
    backpack.appendChild(document.getElementById(item));
  } else {
    const roomName = getCurrentRoom();
    if (!roomName) return console.log("Current room not found.");

    const itemData = {
      "item-fire1": { room: "kitchen", removeItems: ["item-fire1", "item-fire2"], animation: "item-fire1 1s linear" },
      "item-pocketligher1": { room: "bedroom", changeImage: { target: "item-candle1", src: "graphics/rooms/bedroom/candle2.png" }, removeItems: ["item-pocketligher1"] },
      "item-key1": { room: "exit", changeImage: { target: "item-door1", src: "graphics/rooms/exit/door.jpg" }, removeItems: ["item-key1"], clickEvent: { target: "item-door1", fn: () => createNewWindow('Кодът за излизане от стаята', 'keypad', 'graphics/rooms/exit/keypad.svg') } },
      "item-lightbulb1": { room: "bedroom", changeRoomStyle: { target: "bedroom", style: "brightness(100%)" }, removeItems: ["item-lightbulb1"] },
      "item-teddy1": { room: "bedroom", changeImage: { target: "item-bed1", src: "graphics/rooms/bedroom/bed-teddy.png" }, removeItems: ["item-teddy1"], clickEvent: { target: "item-bed1", fn: () => createNewWindow('Легло', 'image', 'graphics/rooms/bedroom/bed-teddy-zoom.png') } },
      "item-wateringcan1": { room: "office", changeImage: { target: "item-flower1", src: "graphics/rooms/office/flower2.png" }, removeItems: ["item-wateringcan1"] },
      "item-apple1": { room: "kitchen", removeItems: ["item-apple1"], fruitBowl: true }
    };

    if (itemData[item] && itemData[item].room === roomName) {
      useItem(item, itemData[item]);
      console.log(item + " used successfully in the " + roomName);
    } else {
      console.log(item + " cannot be used in " + roomName);
    }
  }
}

function useItem(item, options) {
  const itemEl = document.getElementById(item);

  if (!itemEl) {
      console.warn(`Item ${item} not found`);
      return;
  }

  const backpack = document.getElementById('backpack');
  if (itemEl.parentNode === backpack) {
      itemEl.remove();
  }
  
  if (options.changeImage) {
      document.getElementById(options.changeImage.target).src = options.changeImage.src;
  }

  if (options.removeItems) {
      options.removeItems.forEach(id => document.getElementById(id)?.remove());
  }
  
  if (options.animation) {
      const el = document.getElementById(item);
      el.style.animation = options.animation;
  }

  if (options.changeRoomStyle) {
      document.getElementById(options.changeRoomStyle.target).style.filter = options.changeRoomStyle.style;
  }

  if (options.clickEvent) {
      document.getElementById(options.clickEvent.target).addEventListener("click", options.clickEvent.fn);
  }

  // Fruit bowl special case
  if (options.fruitBowl) {
    const fruitNum = Math.floor(Math.random() * 4) + 1;
    sessionStorage.setItem('fruitbowlNumber', fruitNum);

    const fruitbowl = document.getElementById('item-fruitbowl1');
    fruitbowl.src = `graphics/rooms/kitchen/fruitbowl${fruitNum}.png`;
    document.getElementById('item-fruitbowl1').addEventListener("click", function() {
      createNewWindow('Интересни букви върху купата', 'image', `graphics/rooms/kitchen/fruitbowl${fruitNum}.png`)
    });
  }
    saveProgressJS(
      window.CURRENT_USER.username, 
      getCurrentRoom(), 
      item, 
      Number(sessionStorage.getItem('hints')||0), 
      Number(sessionStorage.getItem('fruitbowlNumber')||0), 
      sessionStorage.getItem('time')||0
    );
}

function saveProgressJS(username, room, item, hints, fruitbowl, start_time) {
  fetch('saveProgress.php',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({username, room, item, hints, fruitbowl, start_time})
  }).then(r=>r.json()).then(data=>console.log(data.message));
}

function useItemfromBackpack(requiredItemId) {
    const itemId = event.target.id;
    const config = ITEM_CONFIG[itemId];
    if (!config) return console.log(`No config for ${itemId}`);

    const requiredItem = document.getElementById(requiredItemId);

    if (!requiredItem || requiredItem.parentNode.id !== "backpack") {
        console.log(`You need ${requiredItemId} in the backpack to use ${itemId}`);
        return;
    }

    const currentRoom = getCurrentRoom();
    if (config.room && config.room !== currentRoom) {
        console.log(`${itemId} cannot be used in ${currentRoom}`);
        return;
    }

    useItem(itemId, config);
}

function removeItem() {
  const item = event.target.id;
  document.getElementById(item)?.remove();
  console.log(item + " removed.");
}

function createNewWindow(title, windowtype, content) {
  if (document.querySelector('.puzzleWindow')) {
    console.log("Close the other window before opening another.");
    return;
  }

  const newWindow = createPuzzleWindow(title);
  createCloseButton(newWindow, () => {
    if (windowtype === "keypad") {
      for (let i = 1; i <= 7; ++i) {
        sessionStorage.setItem(`yourInput${i}`, document.getElementById(`newInput${i}`)?.value || "");
      }
      sessionStorage.setItem('yourTextarea', document.getElementById('yourTextarea')?.value || "");
    }
    newWindow.remove();
  });

  switch(windowtype) {
      case "image":
      case "zoom": {
        const img = document.createElement('img');
        if (windowtype === "zoom") {
          var clickedItem = document.getElementById(event.target.id); 
          img.src = clickedItem.src;
        } else {
          img.src = content;
        }

        img.draggable = false;
        newWindow.appendChild(img);
        break;
      }
      case "hint": {
        appendText(newWindow, content, { fontSize: "24px" });
        break;
      }

      case "calendarquiz": {
      const img = appendImage(
        newWindow,
        sessionStorage.getItem('calendar1') == 1
          ? "graphics/rooms/kitchen/calendar-correct.png"
          : content,
        { height: "40vw" }
      );

      const input = appendInput(newWindow, "calendarInput", "Отговор...", 20);

      const btn = document.createElement('button');
      btn.textContent = "✔️";
      newWindow.appendChild(btn);

      const check = handleCalendarQuiz(input, img);
      btn.addEventListener("click", check);
      break;
    }

      case "keypad": {
        const inputs = createKeypadInputs(newWindow, 7);

        const btn = document.createElement('button');
        btn.textContent = "✔️";
        newWindow.appendChild(btn);

        const textarea = document.createElement('textarea');
        textarea.id = "yourTextarea";
        textarea.placeholder = "Тук можете да си записвате бележки...";
        textarea.value = sessionStorage.getItem('yourTextarea') || "";
        newWindow.appendChild(textarea);

        btn.addEventListener('click', () => handleKeypadSubmit(inputs));
        break;
      }

      case "cabinet": {
        appendImage(newWindow, "graphics/rooms/bedroom/cabinet-open.png");

        if (sessionStorage.getItem('wateringcan') == 0) {
          const item = document.createElement('img');
          item.src = "graphics/rooms/bedroom/wateringcan.png";
          item.id = "item-wateringcan1";
          item.draggable = false;
          item.dataset.pickable = "true";

          Object.assign(item.style, {
            position: "absolute",
            top: "55%",
            left: "32%",
            width: "17%"
          });

          item.addEventListener("click", () => {
            toggleBackpack();
            sessionStorage.setItem('wateringcan', 1);
          });

          newWindow.appendChild(item);
        }
        break;
      }

      case "tutorial": {
      appendText(
        newWindow,
        "Трябва да излезете от стаята възможно най-бързо. Можете да използвате стрелките долу  наляво и надясно, за да превключвате между стаи." + 
        "Като щракнете върху някои елементи, можете да взаимодействате с тях или да ги събирате. Трябва да откриете седемцифрения таен код и да го въведете на вратата в края." +
        "Цифрите са скрити, така че дръжте очите си отворени. В края можете да видите за колко време сте успяли да избягате и да опитате отново, за да подобрите времето си.",
        {}
      );

      Object.assign(newWindow.style, {
        background: "#4c2993",
        color: "#fff",
        border: "8px solid #fff",
        textAlign: "left",
        paddingLeft: "5px"
      });
      break;
    }
      default:
          console.warn("Unknown window type", windowtype);
  }

  document.getElementById("puzzleWindowContainer").appendChild(newWindow);
  console.log("New window with title " + title + " cerated.");
}

function createPuzzleWindow(title) {
    const newWindow = document.createElement('div');
    newWindow.className = 'puzzleWindow';
    const newTitle = document.createElement('h1');
    newTitle.textContent = title;
    newWindow.appendChild(newTitle);
    return newWindow;
}

function createCloseButton(newWindow, onClose) {
    const btn = document.createElement('i');
    btn.className = "fas fa-times-circle closeWindowBtn";
    btn.addEventListener('click', onClose);
    newWindow.appendChild(btn);
    return btn;
}

function appendImage(window, src, options={}) {
    const img = document.createElement('img');
    img.src = src;
    img.draggable = options.draggable ?? false;
    if(options.height) img.style.height = options.height;
    window.appendChild(img);
    return img;
}

function appendText(window, text, style={}) {
    const p = document.createElement('p');
    p.textContent = text;
    Object.assign(p.style, style);
    window.appendChild(p);
    return p;
}

function appendInput(window, id, placeholder, maxLength = 1) {
  const input = document.createElement('input');
  input.type = "text";
  input.id = id;
  input.placeholder = placeholder;
  input.maxLength = maxLength;
  window.appendChild(input);
  return input;
}

function handleCalendarQuiz(input,image,correctAnswer = 'СТОКХОЛМ',storageKey = 'calendar1',correctImage = 'graphics/rooms/kitchen/calendar-correct.png') {
  const checkAnswer = () => {
    if (input.value.toUpperCase().includes(correctAnswer)) {
      console.log('Correct answer!');
      input.value = '';
      image.src = correctImage;
      sessionStorage.setItem(storageKey, 1);
    } else {
      console.log('Wrong answer!');
      input.value = '';
    }
  };

  input.addEventListener('keyup', (e) => {
    if (e.key === "Enter") checkAnswer();
  });

  return checkAnswer;
}

function createKeypadInputs(container, count = 7) {
  const inputs = [];

  for (let i = 1; i <= count; i++) {
    const input = document.createElement('input');
    input.type = 'text';
    input.inputMode = 'numeric';
    input.maxLength = 1;
    input.id = `newInput${i}`;
    input.placeholder = "0";
    input.value = sessionStorage.getItem(`yourInput${i}`) || "";

    input.addEventListener('keyup', () => {
      if (input.value && i < count) inputs[i].focus();
    });

    container.appendChild(input);
    inputs.push(input);
  }

  return inputs;
}

function handleKeypadSubmit(inputs) {
  const fruitbowlCodes = {
    1: ["2915746", "9215764"],
    2: ["6475129", "6475192"],
    3: ["7529164", "7592164"],
    4: ["5764291", "5764921"]
  };

  const fruitbowlNumber = sessionStorage.getItem('fruitbowlNumber');
  const [code1, code2] = fruitbowlCodes[fruitbowlNumber] || ["", ""];
  const yourCode = inputs.map(i => i.value).join('');

  if (yourCode !== code1 && yourCode !== code2) {
    inputs.forEach(i => i.value = "");
    return;
  }

  const time = Number(sessionStorage.getItem('time')) || 0;
  sessionStorage.setItem('yourTime', time);

  const min = Math.floor(time / 60);
  const sec = time % 60;

  document.getElementById('yourtime').textContent = `Време: ${min}:${sec.toString().padStart(2, '0')} мин`;

  fetch(`getHighscore.php?username=${encodeURIComponent(window.CURRENT_USER.username)}`)
    .then(r => r.json())
    .then(data => {
      let recordText = 'Рекорд: -';

      if (data.success && data.best_time !== null) {
        const best = Number(data.best_time);
        const bestMin = Math.floor(best / 60);
        const bestSec = best % 60;

        if (time < best) {
          recordText = `Рекорд: ${min}:${sec.toString().padStart(2, '0')} мин - Нов рекорд!`;
        } else {
          recordText = `Рекорд: ${bestMin}:${bestSec.toString().padStart(2, '0')} мин`;
        }
      } else {
        recordText = `Рекорд: ${min}:${sec.toString().padStart(2, '0')} мин`;
      }

      document.getElementById('highscore').textContent = recordText;
    });

  document.getElementById('hintcounter').textContent = 'Използвани подсказки: ' + (sessionStorage.getItem('hints') || 0);

  ["exit", "backpack", "controlButtons"].forEach(id =>
    document.getElementById(id).style.display = "none"
  );

  document.querySelector('.puzzleWindow')?.remove();
  document.getElementById('congrats').style.display = "block";

  saveFinalScore(window.CURRENT_USER.username, time, Number(sessionStorage.getItem('hints') || 0), Number(fruitbowlNumber || 0));

  inputs.forEach(i => i.value = "");
}

function saveFinalScore(username, alltime, hints, fruitbowl) {
  fetch('saveRanking.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, alltime, hints, fruitbowl })
  })
  .then(r => r.json())
  .then(data => console.log(data.message));
}

function playgame() {
  if (!window.CURRENT_USER || !window.CURRENT_USER.username) return;

  rooms.forEach(r => document.getElementById(r).style.display = "none");
  document.getElementById("office").style.display = "block";

  ["startscreen", "congrats"].forEach(id => document.getElementById(id).style.display = "none");
  ["backpack", "controlButtons", "help-btn"].forEach(id => document.getElementById(id).style.display = "block");

  sessionStorage.clear();
  sessionStorage.setItem('time', 0);
  sessionStorage.setItem('hints', 0);
  sessionStorage.setItem('wateringcan', 0);
  sessionStorage.setItem('calendar1', 0);
  sessionStorage.setItem('fruitbowlNumber', 0);
  document.getElementById('item-fruitbowl1').src = `graphics/rooms/kitchen/fruitbowl.png`;

  if (!window.timeInterval) {  
    window.timeInterval = setInterval(timecounter, 1000);
  }
}

function timecounter() {
  const time = parseInt(sessionStorage.getItem('time')) || 0;
  sessionStorage.setItem('time', time + 1);
}

function getHint() {
  let hints = Number(sessionStorage.getItem('hints')) || 0;

  if (hints >= 12) {
    createNewWindow('Всички подсказки са използвани','hint','Няма повече подсказки.');
    return;
  }

  ++hints;
  sessionStorage.setItem('hints', hints);

  const hintTexts = [
    "Огледай се!",
    "Можеш ли да осветиш тъмната стая?",
    "Къде е скрит тайният ключ?",
    "Изгаси ли огъня вече?",
    "Местата са отбелязани с цифри на картата на Европа.",
    "Плюшеното мече на правилното място ли е?",
    "Цветята не могат да растат без вода.",
    "Обувките са само за декорация.",
    "Какво означават буквите на стената? Може би номер?",
    "Думата на стената (АФГ) може да се дешифрира с шифъра на бюрото. Това ще ви даде едно от седемте числа.",
    "Буквите на купата могат да имат нещо общо с реда на кода?",
    "Инициалите на цифрите може да имат значение"
  ];

  createNewWindow(`Подсказка ${hints}/12`,'hint',hintTexts[hints - 1]);
}