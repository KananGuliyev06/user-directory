const users = [
  { name: "Aysel Mammadova", email: "aysel.m@example.com", city: "Baku" },
  { name: "Kamran Aliyev", email: "kamran.a@example.com", city: "Ganja" },
  { name: "Leyla Hasanova", email: "leyla.h@example.com", city: "Sumqayit" },
  { name: "Rauf Huseynov", email: "rauf.h@example.com", city: "Baku" },
  { name: "Nigar Ismayilova", email: "nigar.i@example.com", city: "Shaki" },
  { name: "Elvin Guliyev", email: "elvin.g@example.com", city: "Lankaran" },
  { name: "Sevinc Rzayeva", email: "sevinc.r@example.com", city: "Baku" },
  { name: "Tural Babayev", email: "tural.b@example.com", city: "Mingachevir" },
  { name: "Gunel Qasimova", email: "gunel.q@example.com", city: "Ganja" },
  { name: "Orkhan Sadiqov", email: "orkhan.s@example.com", city: "Quba" },
  { name: "Fidan Najafova", email: "fidan.n@example.com", city: "Baku" },
  { name: "Murad Abbasov", email: "murad.a@example.com", city: "Sumqayit" },
];

const listEl = document.getElementById("user-list");
const searchEl = document.getElementById("search");
const emptyEl = document.getElementById("empty");
const countEl = document.getElementById("count");

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function render(items) {
  listEl.innerHTML = "";

  items.forEach((user) => {
    const li = document.createElement("li");
    li.className = "user";
    li.innerHTML = `
      <div class="avatar">${getInitials(user.name)}</div>
      <div>
        <h2>${user.name}</h2>
        <p>${user.email}</p>
        <p>${user.city}</p>
      </div>
    `;
    listEl.appendChild(li);
  });

  emptyEl.hidden = items.length !== 0;
  countEl.textContent = `${items.length} of ${users.length} users`;
}

// Filter logic (later you will move this to js/filter.js)
function filterUsers(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (u) =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q)
  );
}

const sortEl = document.getElementById("sort");

function sortUsers(list, order) {
  const sorted = [...list];
  sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (order === "desc") sorted.reverse();
  return sorted;
}

function update() {
  const filtered = filterUsers(users, searchEl.value);
  render(sortUsers(filtered, sortEl.value));
}

searchEl.addEventListener("input", update);
sortEl.addEventListener("change", update);

update();
