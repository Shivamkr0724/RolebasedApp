import LogoutButton from "../components/LogoutButton";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">🛠 Admin Dashboard</h1>
        <LogoutButton />
      </div>
    </div>
  );
};

export default AdminDashboard;
