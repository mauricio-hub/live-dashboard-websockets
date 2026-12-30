const endpoint = 'ws://localhost:3000';
const get = id => document.getElementById(id);
const stream = get('stream');
const clear = get('clearLog');
get('endpoint').textContent = endpoint;
let total = 0;

const buckets = Array(60).fill(0);
const bars = buckets.map(() => get('chart').appendChild(document.createElement('i')));
function draw() {
  const peak = Math.max(1, ...buckets);
  bars.forEach((bar, i) => {
    bar.style.height = Math.max(2, 36 * buckets[i] / peak) + 'px';
    bar.classList.toggle('active', buckets[i] > 0);
  });
}
setInterval(() => {
  buckets.shift();
  buckets.push(0);
  draw();
}, 1000);

function receive(data) {
  const time = new Date().toTimeString().slice(0, 8);
  const row = document.createElement('div');
  const stamp = document.createElement('time');
  stamp.textContent = time;
  row.append(stamp, data);
  stream.prepend(row);
  if (stream.children.length > 100) stream.lastElementChild.remove();
  get('empty').hidden = true;
  clear.disabled = false;
  get('count').textContent = ++total;
  get('last').textContent = time;
  buckets[59]++;
  draw();
}

clear.onclick = () => {
  stream.replaceChildren();
  get('empty').textContent = 'Log cleared. Listening for new messages…';
  get('empty').hidden = false;
  clear.disabled = true;
};

connectChat(endpoint, receive);
