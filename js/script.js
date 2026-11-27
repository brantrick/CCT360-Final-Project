// sizes are in % of the room
let PW = 3;          // player width
let PH = 4.8;        // player height (room is 16:10)
let SPEED = 0.35;
let REACH = 9;       // how far your hand can reach
let ECHO_RANGE = 30;

// room data
let rooms = [
  {
    name: "Bedroom",
    echo: false,
    start: { x: 33, y: 40 },
    goals: ["Find the bedroom door"],
    hint: "Move your mouse close to you to feel around. Walk with WASD.",
    objects: [
      { name: "Bed", type: "soft", x: 4, y: 8, w: 22, h: 42, text: "Soft, rumpled sheets. Your bed, still warm." },
      { name: "Nightstand", type: "wood", x: 27, y: 8, w: 8, h: 13, text: "A small table. Your phone charger, cable still plugged in." },
      { name: "Dresser", type: "wood", x: 55, y: 3, w: 26, h: 14, text: "Smooth drawers with round knobs. The dresser." },
      { name: "Rug", type: "rug", x: 36, y: 55, w: 24, h: 26, solid: false, text: "Thick and fuzzy. The rug, so you're near the middle of the room." },
      { name: "Chair", type: "wood", x: 80, y: 62, w: 9, h: 15, text: "A chair with yesterday's shirt over the back." },
      { name: "Laundry", type: "soft", x: 8, y: 74, w: 10, h: 16, text: "Woven plastic, full of clothes. The laundry basket." },
      { name: "Door", type: "door", x: 96, y: 38, w: 4, h: 22, goal: 1, text: "Cool and flat with a metal handle. The door." }
    ]
  },
  {
    name: "Kitchen",
    echo: true,
    start: { x: 12, y: 60 },
    goals: ["Find the kettle and switch it on"],
    hint: "Click or press Space to click your tongue. Listen for what echoes back.",
    objects: [
      { name: "Counter", type: "counter", x: 0, y: 0, w: 58, h: 14, text: "A long, smooth countertop. Crumbs from last night." },
      { name: "Sink", type: "metal", x: 14, y: 2, w: 12, h: 10, text: "Cold steel, still damp. The sink." },
      { name: "Stove", type: "appliance", x: 38, y: 2, w: 13, h: 10, text: "Ridged burner grates. The stove, switched off." },
      { name: "Fridge", type: "appliance", x: 61, y: 0, w: 13, h: 17, text: "Tall and humming. The fridge, covered in magnets." },
      { name: "Table", type: "wood", x: 34, y: 46, w: 22, h: 24, text: "A wooden table. Someone left a mug on it." },
      { name: "Chair", type: "wood", x: 28, y: 52, w: 5, h: 12, text: "A chair, pushed in." },
      { name: "Chair", type: "wood", x: 57, y: 52, w: 5, h: 12, text: "A chair, pushed in." },
      { name: "Island", type: "counter", x: 78, y: 38, w: 20, h: 14, text: "Cool stone. The kitchen island." },
      { name: "Kettle", type: "metal", x: 85, y: 40, w: 6, h: 12, goal: 1, text: "A smooth handle and a switch underneath. The kettle." },
      { name: "Bin", type: "metal", x: 3, y: 78, w: 6, h: 12, text: "A lid that swings. The garbage bin." }
    ]
  },
  {
    name: "Hallway",
    echo: true,
    start: { x: 70, y: 48 },
    goals: ["Find your phone", "Grab your keys", "Head out the front door"],
    hint: "Your phone is ringing somewhere. It gets louder as you get closer.",
    objects: [
      { name: "Wall", type: "wall", x: 0, y: 0, w: 100, h: 22, text: "A painted wall." },
      { name: "Wall", type: "wall", x: 0, y: 78, w: 100, h: 22, text: "A painted wall." },
      { name: "Side table", type: "wood", x: 2, y: 26, w: 9, h: 16, text: "A narrow table." },
      { name: "Phone", type: "phone", x: 6, y: 28, w: 5, h: 10, goal: 1, text: "Buzzing under your fingers. Your phone." },
      { name: "Shoes", type: "wood", x: 30, y: 66, w: 15, h: 12, text: "Rows of shoes. Yours have the double knots." },
      { name: "Coats", type: "wood", x: 55, y: 22, w: 6, h: 10, text: "Coats on hooks. Your jacket has the long zipper pull." },
      { name: "Umbrellas", type: "metal", x: 70, y: 70, w: 5, h: 8, text: "A metal bucket of umbrellas." },
      { name: "Shelf", type: "wood", x: 84, y: 22, w: 9, h: 12, text: "A small shelf by the door." },
      { name: "Keys", type: "keys", x: 86, y: 26, w: 5, h: 8, goal: 2, text: "A bowl with your keys in it." },
      { name: "Front door", type: "door", x: 96, y: 36, w: 4, h: 28, goal: 3, text: "The front door. Deadbolt first, then the handle." }
    ]
  },
  {
    name: "Street",
    echo: true,
    start: { x: 45, y: 78 },
    goals: ["Follow the ticking to the crossing button", "Cross when you hear the signal"],
    hint: "Traffic is loud. Listen for the slow ticking of the crossing button.",
    objects: [
      { name: "Far sidewalk", type: "curb", x: 0, y: 0, w: 100, h: 16, goal: 2, text: "The far sidewalk." },
      { name: "Road", type: "road", x: 0, y: 16, w: 100, h: 44, solid: false, text: "Asphalt. Cars are close." },
      { name: "Crosswalk", type: "crosswalk", x: 60, y: 16, w: 18, h: 44, solid: false, text: "Painted stripes. The crosswalk." },
      { name: "Street light", type: "metal", x: 14, y: 64, w: 3, h: 6, text: "A cold metal pole. A street light." },
      { name: "Bench", type: "wood", x: 22, y: 84, w: 15, h: 9, text: "A bench with wooden slats. The bus stop." },
      { name: "Bin", type: "metal", x: 52, y: 65, w: 4, h: 7, text: "A city garbage bin." },
      { name: "Button", type: "pole", x: 80, y: 61, w: 3, h: 6, goal: 1, text: "A button with a raised arrow pointing across the street." },
      { name: "Tree", type: "plant", x: 88, y: 78, w: 9, h: 14, text: "Rough bark. A tree in a planter." }
    ]
  }
];

let roomDiv = document.getElementById("room");
let caption = document.getElementById("caption");
let goalText = document.getElementById("goal");
let fade = document.getElementById("fade");

let current = 0;
let step = 1;
let px = 0;
let py = 0;
let playing = false;
let lightsOn = false;
let walkOn = false;
let pressed = false;
let tick = 0;
let bumpWait = 0;
let echoTimer;
let felt = null;

let up = false;
let down = false;
let left = false;
let right = false;

let player;
let reach;
let hand;

// one array of dots per room
let paths = [[], [], [], []];

// intro

let lines = document.getElementsByClassName("line");

let lineIndex = 0;
let introTimer = setInterval(showLine, 1300);

function showLine() {
  lines[lineIndex].className = lines[lineIndex].className + " show";
  lineIndex++;
  if (lineIndex == lines.length) {
    clearInterval(introTimer);
  }
}

document.getElementById("startBtn").addEventListener("click", startGame);

function startGame() {
  document.getElementById("intro").className = "screen hidden";
  document.getElementById("game").className = "screen";
  loadRoom(0);
  setInterval(update, 30);
}

// sound

function playSound(id, volume) {
  let s = document.getElementById(id);
  s.volume = volume;
  s.currentTime = 0;
  s.play();
}

function stopSound(id) {
  let s = document.getElementById(id);
  s.pause();
  s.currentTime = 0;
}

function stopLoops() {
  stopSound("phoneSound");
  stopSound("trafficSound");
  stopSound("tickSound");
  stopSound("walkSound");
}

// building rooms

function makeThing(obj, parent) {
  let div = document.createElement("div");
  div.className = "thing " + obj.type;
  div.style.left = obj.x + "%";
  div.style.top = obj.y + "%";
  div.style.width = obj.w + "%";
  div.style.height = obj.h + "%";
  div.innerHTML = "<span>" + obj.name + "</span>";
  parent.appendChild(div);
  return div;
}

function loadRoom(n) {
  current = n;
  step = 1;
  walkOn = false;
  pressed = false;
  let r = rooms[n];

  roomDiv.innerHTML = "";
  for (let i = 0; i < r.objects.length; i++) {
    r.objects[i].el = makeThing(r.objects[i], roomDiv);
  }

  reach = document.createElement("div");
  reach.id = "reach";
  reach.style.width = REACH * 2 + "%";
  reach.style.height = REACH * 2 * 1.6 + "%";
  roomDiv.appendChild(reach);

  player = document.createElement("div");
  player.id = "player";
  roomDiv.appendChild(player);

  hand = document.createElement("div");
  hand.id = "hand";
  roomDiv.appendChild(hand);

  px = r.start.x;
  py = r.start.y;
  drawPlayer();

  document.getElementById("roomName").innerHTML = r.name;
  goalText.innerHTML = r.goals[0];
  caption.innerHTML = r.hint;

  stopLoops();
  if (r.name == "Hallway") {
    playSound("phoneSound", 0.3);
  }
  if (r.name == "Street") {
    playSound("trafficSound", 0.35);
    playSound("tickSound", 0.2);
  }
  playing = true;
}

function drawPlayer() {
  player.style.left = px + "%";
  player.style.top = py + "%";
  reach.style.left = px + PW / 2 - REACH + "%";
  reach.style.top = py + PH / 2 - REACH * 1.6 + "%";
}

// movement

document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUp);

function keyDown(e) {
  let k = e.key.toLowerCase();
  if (k == "w" || k == "arrowup") { up = true; }
  if (k == "s" || k == "arrowdown") { down = true; }
  if (k == "a" || k == "arrowleft") { left = true; }
  if (k == "d" || k == "arrowright") { right = true; }
  if (k == " ") {
    e.preventDefault();
    echo();
  }
  if (k == "l") {
    toggleLights();
  }
}

function keyUp(e) {
  let k = e.key.toLowerCase();
  if (k == "w" || k == "arrowup") { up = false; }
  if (k == "s" || k == "arrowdown") { down = false; }
  if (k == "a" || k == "arrowleft") { left = false; }
  if (k == "d" || k == "arrowright") { right = false; }
}

// runs every 30ms
function update() {
  if (playing == false) {
    return;
  }
  tick++;
  if (bumpWait > 0) {
    bumpWait--;
  }

  let dx = 0;
  let dy = 0;
  if (left) { dx = -SPEED; }
  if (right) { dx = SPEED; }
  if (up) { dy = -SPEED * 1.6; }
  if (down) { dy = SPEED * 1.6; }

  // try each direction on its own so you can slide along walls
  if (dx != 0 && canMove(px + dx, py)) {
    px = px + dx;
  }
  if (dy != 0 && canMove(px, py + dy)) {
    py = py + dy;
  }

  if (dx != 0 || dy != 0) {
    drawPlayer();
    if (tick % 12 == 0) {
      playSound("stepSound", 0.5);
    }
    if (tick % 8 == 0) {
      paths[current].push({ x: px + PW / 2, y: py + PH / 2 });
    }
  }

  updateSounds();
}

function overlaps(x, y, o) {
  return x < o.x + o.w && x + PW > o.x && y < o.y + o.h && y + PH > o.y;
}

function canMove(x, y) {
  if (x < 0 || y < 0 || x + PW > 100 || y + PH > 100) {
    bump(null);
    return false;
  }

  // the road is off limits until the walk signal
  if (rooms[current].name == "Street" && y < 60) {
    let inCrosswalk = x >= 60 && x + PW <= 78;
    if (walkOn == false || inCrosswalk == false) {
      if (walkOn) {
        caption.innerHTML = "Stay inside the crosswalk.";
      } else {
        caption.innerHTML = "Cars rush past right in front of you. Not yet.";
      }
      return false;
    }
  }

  let objs = rooms[current].objects;
  let hit = null;
  for (let i = 0; i < objs.length; i++) {
    let o = objs[i];
    if (o.solid != false && overlaps(x, y, o)) {
      if (o.goal == step) {
        reachGoal(o);
        return false;
      }
      hit = o;
    }
  }

  if (hit != null) {
    bump(hit);
    return false;
  }
  return true;
}

function bump(o) {
  if (bumpWait == 0) {
    playSound("bumpSound", 0.6);
    bumpWait = 20;
  }
  if (o == null) {
    caption.innerHTML = "A wall.";
  } else {
    caption.innerHTML = o.text;
    if (o.goal > step) {
      caption.innerHTML = o.text + " Not yet: " + rooms[current].goals[step - 1].toLowerCase() + " first.";
    }
  }
}

// goals

function reachGoal(o) {
  let name = rooms[current].name;

  // stop walking so the message can be read
  up = false;
  down = false;
  left = false;
  right = false;

  if (name == "Bedroom") {
    nextRoom();
  } else if (name == "Kitchen") {
    playing = false;
    playSound("kettleSound", 0.8);
    caption.innerHTML = "Click. The water starts to heat up. While it boils, you grab your things.";
    setTimeout(nextRoom, 5000);
  } else if (name == "Hallway") {
    if (step == 1) {
      stopSound("phoneSound");
      caption.innerHTML = "Got it. A reminder: bus at 8:15. Now your keys, in the bowl by the door.";
    } else if (step == 2) {
      playSound("keysSound", 0.8);
      caption.innerHTML = "Keys in your pocket. Now the front door.";
    } else {
      nextRoom();
      return;
    }
    step++;
    goalText.innerHTML = rooms[current].goals[step - 1];
  } else if (name == "Street") {
    if (step == 1 && pressed == false) {
      pressed = true;
      caption.innerHTML = "You hold the button for a few seconds. Now wait for the signal.";
      setTimeout(startWalk, 5000);
    } else if (step == 2) {
      finish();
    }
  }
}

function startWalk() {
  walkOn = true;
  step = 2;
  stopSound("tickSound");
  playSound("walkSound", 0.6);
  goalText.innerHTML = rooms[current].goals[1];
  caption.innerHTML = "The rapid ticking means walk. Stay inside the crosswalk.";
}

function nextRoom() {
  playing = false;
  fade.className = "on";
  playSound("doorSound", 0.7);
  setTimeout(changeRoom, 1000);
}

function changeRoom() {
  loadRoom(current + 1);
  fade.className = "";
}

// sounds that change with distance

function distance(x1, y1, x2, y2) {
  let dx = x2 - x1;
  let dy = (y2 - y1) / 1.6;
  return Math.sqrt(dx * dx + dy * dy);
}

function soundFrom(o) {
  let d = distance(px + PW / 2, py + PH / 2, o.x + o.w / 2, o.y + o.h / 2);
  let v = 1 - d / 80;
  if (v < 0.05) {
    v = 0.05;
  }
  return v;
}

function updateSounds() {
  let r = rooms[current];
  if (r.name == "Hallway" && step == 1) {
    document.getElementById("phoneSound").volume = soundFrom(r.objects[3]);
  }
  if (r.name == "Street" && walkOn == false) {
    document.getElementById("tickSound").volume = soundFrom(r.objects[6]);
  }
}

// echo

roomDiv.addEventListener("mousedown", echo);

function echo() {
  if (playing == false) {
    return;
  }
  let r = rooms[current];
  if (r.echo == false) {
    caption.innerHTML = "You haven't woken up enough for that yet. Use your hands.";
    return;
  }

  playSound("clickSound", 0.9);

  let cx = px + PW / 2;
  let cy = py + PH / 2;

  let ring = document.createElement("div");
  ring.className = "ring";
  ring.style.left = cx + "%";
  ring.style.top = cy + "%";
  roomDiv.appendChild(ring);

  // light up everything close enough to echo back
  for (let i = 0; i < r.objects.length; i++) {
    let o = r.objects[i];
    let d = distance(cx, cy, o.x + o.w / 2, o.y + o.h / 2);
    if (d < ECHO_RANGE) {
      o.el.className = "thing " + o.type + " seen";
    }
  }

  // hide it all again after a moment
  clearTimeout(echoTimer);
  echoTimer = setTimeout(endEcho, 1400);
}

function endEcho() {
  let objs = rooms[current].objects;
  for (let i = 0; i < objs.length; i++) {
    objs[i].el.className = "thing " + objs[i].type;
  }
  let rings = document.getElementsByClassName("ring");
  for (let i = rings.length - 1; i >= 0; i--) {
    roomDiv.removeChild(rings[i]);
  }
}

// touch

roomDiv.addEventListener("mousemove", feel);
roomDiv.addEventListener("mouseleave", leaveRoom);

function feel(e) {
  if (playing == false) {
    return;
  }
  let mx = e.offsetX / roomDiv.clientWidth * 100;
  let my = e.offsetY / roomDiv.clientHeight * 100;
  hand.style.left = mx + "%";
  hand.style.top = my + "%";

  // let go of whatever you were touching
  if (felt != null) {
    felt.el.className = "thing " + felt.type;
    felt = null;
  }

  let objs = rooms[current].objects;

  let d = distance(px + PW / 2, py + PH / 2, mx, my);
  if (d > REACH) {
    hand.className = "";
    return;
  }
  hand.className = "close";

  // last match wins so small things on top of tables are found first
  let found = null;
  for (let i = 0; i < objs.length; i++) {
    let o = objs[i];
    if (mx > o.x && mx < o.x + o.w && my > o.y && my < o.y + o.h) {
      found = o;
    }
  }

  if (found != null) {
    felt = found;
    found.el.className = "thing " + found.type + " felt";
    caption.innerHTML = found.text;
  }
}

function leaveRoom() {
  hand.className = "";
}

// lights

document.getElementById("lightsBtn").addEventListener("click", toggleLights);

function toggleLights() {
  lightsOn = !lightsOn;
  let btn = document.getElementById("lightsBtn");
  if (lightsOn) {
    roomDiv.className = "lights";
    btn.innerHTML = "Lights: on (L)";
  } else {
    roomDiv.className = "";
    btn.innerHTML = "Lights: off (L)";
  }
  btn.blur();
}

// ending

function finish() {
  playing = false;
  fade.className = "on";
  setTimeout(showEnding, 1000);
}

function showEnding() {
  stopLoops();
  document.getElementById("game").className = "screen hidden";
  document.getElementById("ending").className = "screen";

  let maps = document.getElementById("maps");
  maps.innerHTML = "";
  for (let n = 0; n < rooms.length; n++) {
    let box = document.createElement("div");
    box.className = "mapBox";
    box.innerHTML = "<h3>" + rooms[n].name + "</h3>";

    let mini = document.createElement("div");
    mini.className = "mini lights";
    for (let i = 0; i < rooms[n].objects.length; i++) {
      makeThing(rooms[n].objects[i], mini);
    }
    for (let i = 0; i < paths[n].length; i++) {
      let dot = document.createElement("div");
      dot.className = "dot";
      dot.style.left = paths[n][i].x + "%";
      dot.style.top = paths[n][i].y + "%";
      mini.appendChild(dot);
    }

    box.appendChild(mini);
    maps.appendChild(box);
  }

  fade.className = "";
  window.scrollTo(0, 0);
}

document.getElementById("replayBtn").addEventListener("click", replay);

function replay() {
  paths = [[], [], [], []];
  document.getElementById("ending").className = "screen hidden";
  document.getElementById("game").className = "screen";
  loadRoom(0);
}

