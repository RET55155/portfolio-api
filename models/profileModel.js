
let profiles = [
  {
    id: 1,
    name: 'Aliya Sadykova',
    email: 'aliya@example.com',
    title: 'Frontend Developer',
    bio: 'I like building.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 2,
    name: 'Timur Akhmetov',
    email: 'timur@example.com',
    title: 'Backend Developer',
    bio: 'I work with Node.js',
    skills: ['Node.js', 'Express'],
  },
];

let nextId = 3;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((profile) => profile.id === id);
}

function create(data) {
  const profile = {
    id: nextId,
    name: data.name,
    email: data.email,
    title: data.title,
    bio: data.bio,
    skills: data.skills || [],
  };

  nextId = nextId + 1;
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const profile = getById(id);

  if (!profile) {
    return null;
  }

  profile.name = data.name;
  profile.email = data.email;
  profile.title = data.title;
  profile.bio = data.bio;
  profile.skills = data.skills || [];
  return profile;
}

function remove(id) {
  const profile = getById(id);

  if (!profile) {
    return false;
  }

  profiles = profiles.filter((item) => item.id !== id);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
