import UserTable from "../components/User"
import Profile from "../pages/Profile";

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem("user"));


  return (
    <>
      {user?.role === "admin" ? (
        <UserTable/>
      ):(
        <Profile/>
      )}
    </>
  )
}

export default Dashboard
