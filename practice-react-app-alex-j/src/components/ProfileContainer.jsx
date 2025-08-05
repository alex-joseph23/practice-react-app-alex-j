import ProfileCard from "./ProfileCard";
function ProfileContainer(){
    return( <div className="profile-container">
        <h1>Profiles</h1>
        <ProfileCard name="Alex" age={24} bio=" waffle enthusiast"/>
        <ProfileCard name="Alexandra" age={16} bio=" unironically into Modern Baseball"/>
        <ProfileCard name="AJ" age={60} bio=" Hopefully retired"/>   
    </div>);
}
export default ProfileContainer;