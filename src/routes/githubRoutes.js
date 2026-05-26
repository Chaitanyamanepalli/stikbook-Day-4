// ==========================================
// Import express package
// ==========================================
const express = require("express");

// ==========================================
// Create router object
// ==========================================
const router = express.Router();

// ==========================================
// Import controller functions
// ==========================================
const {
    searchUser,
    getUserRepos,
    getRepoDetails,
    getUserStats
} = require("../controllers/githubController");


// ==========================================
// Route : Get GitHub User
// ==========================================
router.get("/user/:username", searchUser);


// ==========================================
// Route : Get User Repositories
// ==========================================
router.get("/repos/:username", getUserRepos);


// ==========================================
// Route : Get Repository Details
// ==========================================
router.get("/repo/:owner/:repo", getRepoDetails);


// ==========================================
// Route : Get User Statistics
// ==========================================
router.get("/stats/:username", getUserStats);


// ==========================================
// Export router
// ==========================================
module.exports = router;
