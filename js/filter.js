export function filterUsers(list, query) {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  return list.filter(
    (u) =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.city.toLowerCase().includes(q),
  );
}
