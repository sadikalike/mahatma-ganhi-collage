// Lets async route handlers pass errors to Express
exports.wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const VENUES = ["Main Block, Hall A", "Main Block, Hall B", "Science Block, Room 12", "Library Hall"];
function hash(s) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}
// Demo logic: seat and venue are derived from username + exam code.
// Replace with real seating allocation when the college provides it.
exports.seatAndVenue = (username, code) => {
  const h = hash(username + code);
  return { seat: (h % 90) + 10, venue: VENUES[h % VENUES.length] };
};
