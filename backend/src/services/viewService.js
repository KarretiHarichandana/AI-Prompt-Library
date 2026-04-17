let views = {};

const incrementView = (id) => {
  if (!views[id]) views[id] = 0;
  views[id]++;
  return views[id];
};

module.exports = { incrementView };
