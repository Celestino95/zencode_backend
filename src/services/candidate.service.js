let candidates = [];

exports.getAll = () => {
  return candidates;
};

exports.create = (data) => {
  const newCandidate = {
    id: Date.now().toString(),
    ...data,
    createdAt: new Date().toISOString()
  };

  candidates.push(newCandidate);
  return newCandidate;
};