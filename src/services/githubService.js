// ==========================================
// Service : Fetch GitHub User
// ==========================================
const fetchUser = async (username) => {

    // GitHub API URL
    const url = `https://api.github.com/users/${username}`;

    // Fetch user data
    const response = await fetch(url);

    // Handle API errors
    if (!response.ok) {

        throw new Error("GitHub user not found");
    }

    // Convert response to JSON
    const data = await response.json();

    // Return user data
    return data;
};




// ==========================================
// Service : Fetch User Repositories
// ==========================================
const fetchRepos = async (username) => {

    // GitHub repos API URL
    const url = `https://api.github.com/users/${username}/repos`;

    // Fetch repositories
    const response = await fetch(url);

    // Handle API errors
    if (!response.ok) {

        throw new Error("Repositories not found");
    }

    // Convert response into JSON
    const data = await response.json();

    // Return repositories
    return data;
};




// ==========================================
// Service : Fetch Repository Details
// ==========================================
const fetchRepoDetails = async (owner, repo) => {

    // GitHub repository API URL
    const url = `https://api.github.com/repos/${owner}/${repo}`;

    // Fetch repository details
    const response = await fetch(url);

    // Handle API errors
    if (!response.ok) {

        throw new Error("Repository not found");
    }

    // Convert response into JSON
    const data = await response.json();

    // Return repository details
    return data;
};




// ==========================================
// Service : Get User Statistics
// ==========================================
const getUserStats = async (username) => {

    // Fetch repositories
    const repos = await fetchRepos(username);

    // Track total stars and forks
    let totalStars = 0;
    let totalForks = 0;

    // Aggregate repository stats
    repos.forEach((repo) => {
        totalStars += repo.stargazers_count;
        totalForks += repo.forks_count;
    });

    // Return summary stats
    return {
        username,
        totalRepositories: repos.length,
        totalStars,
        totalForks
    };
};




// ==========================================
// Export service functions
// ==========================================
module.exports = {
    fetchUser,
    fetchRepos,
    fetchRepoDetails,
    getUserStats
};
