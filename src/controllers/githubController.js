// ==========================================
// Import service functions
// ==========================================
const {
    fetchUser,
    fetchRepos,
    fetchRepoDetails,
    getUserStats: fetchUserStats
} = require("../services/githubService");


// ==========================================
// Import utility function
// ==========================================
const { formatUserProfile } = require("../utils/formatData");




// ==========================================
// Controller : Search GitHub User
// ==========================================
const searchUser = async (req, res) => {

    try {

        // Extract username from params
        const username = req.params.username;

        // Fetch user data
        const userData = await fetchUser(username);

        // Format user data
        const formattedData = formatUserProfile(userData);

        // Send success response
        res.status(200).json({
            success: true,
            data: formattedData
        });

    } catch (error) {

        // Send error response
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ==========================================
// Controller : Get User Repositories
// ==========================================
const getUserRepos = async (req, res) => {

    try {

        // Extract username
        const username = req.params.username;

        // Fetch repositories
        const repos = await fetchRepos(username);

        // Send response
        res.status(200).json({
            success: true,
            totalRepositories: repos.length,
            data: repos
        });

    } catch (error) {

        // Send error response
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ==========================================
// Controller : Get Repository Details
// ==========================================
const getRepoDetails = async (req, res) => {

    try {

        // Extract owner name
        const owner = req.params.owner;

        // Extract repository name
        const repo = req.params.repo;

        // Fetch repo details
        const repoData = await fetchRepoDetails(owner, repo);

        // Send response
        res.status(200).json({
            success: true,
            data: repoData
        });

    } catch (error) {

        // Send error response
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ==========================================
// Controller : Get User Statistics
// ==========================================
const getUserStats = async (req, res) => {

    try {

        // Extract username
        const username = req.params.username;

        // Fetch statistics
        const stats = await fetchUserStats(username);

        // Send response
        res.status(200).json({
            success: true,
            ...stats
        });

    } catch (error) {

        // Send error response
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




// ==========================================
// Export controller functions
// ==========================================
module.exports = {
    searchUser,
    getUserRepos,
    getRepoDetails,
    getUserStats
};
