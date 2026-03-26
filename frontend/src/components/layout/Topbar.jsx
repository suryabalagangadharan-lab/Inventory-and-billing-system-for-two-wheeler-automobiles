export default function Topbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="flex justify-between items-center p-4 bg-[#181818] border-b border-gray-800">
      <h2 className="text-lg tracking-wide">Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="text-gray-400">{user?.name}</span>

        <button
          onClick={logout}
          className="px-3 py-1 bg-red-600 hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}