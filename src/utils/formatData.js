// ==========================================
// Utility Function : Format User Profile
// ==========================================
const formatUserProfile = (userData) => {

    // Return formatted object
    return {

        // GitHub username
        username: userData.login,

        // Full name
        name: userData.name,

        // User bio
        bio: userData.bio,

        // Followers count
        followers: userData.followers,

        // Following count
        following: userData.following,

        // Public repositories
        publicRepositories: userData.public_repos,

        // Avatar image URL
        avatar: userData.avatar_url,

        // GitHub profile link
        profileUrl: userData.html_url
    };
};




// ==========================================
// Export utility function
// ==========================================
module.exports = {
    formatUserProfile
};
