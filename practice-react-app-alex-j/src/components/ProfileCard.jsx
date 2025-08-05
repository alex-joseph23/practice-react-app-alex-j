function ProfileCard(info) {
    return (
        <div className="profile-card">
            <h2>Name:{info.name}</h2>
            <p>Age:{info.age}</p>
            <p>Bio:{info.bio}</p>
        </div>
    );
}
export default ProfileCard;