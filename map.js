/* =====================================================================
   RECCE'S: draws the map on the first page
   The land is made with maths: every subject is a hill, and the height at
   any spot is all the hills added together. Contour lines appear wherever
   that height crosses a whole number, exactly like on a real map.
   ===================================================================== */

// "#ffd766" -> [255, 215, 102], read from the colours in style.css
function readColor(name) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16));
}

// Every place on the map, in the order the route visits them
function mapStops(isPhone) {
  const place = subject => isPhone ? subject.phone : subject.wide;
  return [
    { kind: "start", name: "Not sure? Start here", link: "#/choose", at: isPhone ? [0.15, 0.05] : [0.06, 0.58] },
    ...SUBJECTS.map(subject => ({ kind: "stop", name: subject.name, link: "#/subject/" + subject.id, at: place(subject) })),
    { kind: "finish", name: "My card", link: "#/card", at: isPhone ? [0.62, 0.94] : [0.87, 0.12] }
  ];
}

function drawLand(canvas, width, height, hills) {
  const sharp = Math.min(window.devicePixelRatio || 1, 2);   // crisp lines on sharp screens
  const w = canvas.width = Math.round(width * sharp);
  const h = canvas.height = Math.round(height * sharp);
  const pen = canvas.getContext("2d");
  const image = pen.createImageData(w, h);
  const paper = readColor("--paper"), field = readColor("--field"), wood = readColor("--wood"),
        water = readColor("--water"), contour = readColor("--contour");

  // 1. Work out the height of every dot
  const land = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x / sharp, py = y / sharp;
      let total = 1.1 * Math.sin(px / 83 + 1.3 * Math.sin(py / 97)) + 0.9 * Math.cos(py / 61 + Math.sin(px / 120));
      for (const [hx, hy] of hills) {
        const dx = (px - hx) / 78, dy = (py - hy) / 58;
        const far = dx * dx + dy * dy;
        if (far < 8) total += 6 * Math.exp(-far);      // further away it adds almost nothing, so skip the work
      }
      land[y * w + x] = total;
    }
  }

  // 2. Colour every dot: water in the dips, fields and woods in patches, then contour lines
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x, level = land[i], px = x / sharp, py = y / sharp;
      const patch = Math.sin(px / 110 + 2) + Math.sin(py / 74 + px / 210) + 0.5 * Math.sin(px / 41 - py / 53);
      let color = patch > 0.75 ? field : patch < -0.8 ? wood : paper;
      const isWater = level < -1.15;
      if (isWater) color = water;

      const right = land[x + 1 < w ? i + 1 : i - 1], below = land[y + 1 < h ? i + w : i - w];
      const slope = Math.max(Math.sqrt((right - level) ** 2 + (below - level) ** 2), 0.001);
      const dotsFromLine = Math.abs(level - Math.round(level)) / slope;
      const strength = isWater ? 0 : Math.max(0, Math.min(1, 0.6 * sharp + 0.5 - dotsFromLine)) * 0.8;

      for (let c = 0; c < 3; c++) image.data[i * 4 + c] = color[c] + (contour[c] - color[c]) * strength;
      image.data[i * 4 + 3] = 255;
    }
  }
  pen.putImageData(image, 0, 0);
}

// Builds the whole map inside the given box
function drawMap(box) {
  const width = box.clientWidth, height = box.clientHeight;
  if (!width) return;
  const stops = mapStops(width < 700).map(stop => ({ ...stop, x: stop.at[0] * width, y: stop.at[1] * height }));
  box.replaceChildren();

  const canvas = document.createElement("canvas");
  box.append(canvas);
  drawLand(canvas, width, height, stops.filter(stop => stop.kind === "stop").map(stop => [stop.x, stop.y]));

  // The route: a triangle to start, circles to visit, a double circle to finish
  let shapes = "";
  stops.forEach((stop, index) => {
    const { x, y } = stop;
    if (stop.kind === "start") shapes += `<path d="M${x} ${y - 22}L${x + 20} ${y + 13}H${x - 20}Z"/>`;
    else shapes += `<circle cx="${x}" cy="${y}" r="22"/>`;
    if (stop.kind === "finish") shapes += `<circle cx="${x}" cy="${y}" r="14"/>`;
    const next = stops[index + 1];
    if (next) {
      const far = Math.hypot(next.x - x, next.y - y), gap = 28 / far;   // leave a gap round each circle
      const spot = part => `${x + (next.x - x) * part} ${y + (next.y - y) * part}`;
      shapes += `<path d="M${spot(gap)}L${spot(1 - gap)}"/>`;
    }
  });
  const route = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  route.setAttribute("viewBox", `0 0 ${width} ${height}`);
  route.setAttribute("aria-hidden", "true");
  route.innerHTML = shapes;      // safe: only numbers we worked out ourselves
  box.append(route);

  for (const stop of stops) {
    const link = document.createElement("a");
    link.className = "stop";
    link.href = stop.link;
    link.style.left = stop.x + "px";
    link.style.top = stop.y + "px";
    const name = document.createElement("span");
    name.textContent = stop.name;
    link.append(document.createElement("i"), name);
    box.append(link);
    // If the name would run off the right edge, put it on the other side of the circle
    if (stop.x + link.offsetWidth - 24 > width) link.classList.add("flip");
  }
}
