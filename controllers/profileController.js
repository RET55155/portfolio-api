const Profile = require('../models/profileModel');

// GET
function getProfiles(req, res) {
  res.status(200).json(Profile.getAll());
}

// GET 
function getProfile(req, res) {
  const id = Number(req.params.id);
  const profile = Profile.getById(id);

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
}

// POST 
function createProfile(req, res) {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
}

// PUT 
function updateProfile(req, res) {
  const id = Number(req.params.id);
  const profile = Profile.update(id, req.body);

  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json(profile);
}

// DELETE
function deleteProfile(req, res) {
  const id = Number(req.params.id);
  const deleted = Profile.remove(id);

  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }

  res.status(200).json({ message: 'Profile deleted' });
}

module.exports = {
  getProfiles,
  getProfile,
  createProfile,
  updateProfile,
  deleteProfile,
};
