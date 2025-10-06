const UserProfile = ({
  avatar = "https://i.pravatar.cc/150?img=3",
  username = "Tanpa Nama",
  email = "Tanpa Email",
}) => {
  return (
    <div className="flex items-center space-x-3">
      <div>
        <img src={avatar} alt={username} className="rounded-full size-10" />
      </div>

      <h2 className="font-bold capitalize">{username}</h2>
      <p className="text-xs italic">{email}</p>
    </div>
  );
};

export default UserProfile;
