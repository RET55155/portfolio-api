
let profiles = [
  {
    id: 1,
    name: 'Yerketay Zhanserik',
    email: 'yerketay@example.com',
    title: 'Software Engineering Student',
    bio: 'I started with frontend and now I am learning Express.',
    skills: ['HTML', 'CSS', 'JavaScript', 'Express'],
  },
  {
    id: 2,
    name: 'Sanzhar Bolatuly',
    email: 'sanzhar@example.com',
    title: 'Drone Software Developer',
    bio: 'I write programs for drones that check wind turbines in the steppe.',
    skills: ['Python', 'C++', 'Computer Vision'],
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
