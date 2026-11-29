import React, { useEffect, useState } from "react";
import userAxios from "../api/userAxios";
import blogAxios from "../api/blogAxios";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [myBlogs, setMyBlogs] = useState([]);

  const getProfile = async () => {
    try {
      const res = await userAxios.post("/authLogin");

      console.log(res.data);

      setUser(res.data.user);

      //get all blogs

      const blogRes = await blogAxios.get("/getAllBlogs");

      console.log(blogRes.data);

      //filter logged-in user's blogs

      const allBlogs = blogRes.data.blogs;

      console.log("Logged in user:", res.data.user);
      console.log("All blogs:", allBlogs);

      const filteredBlogs = allBlogs.filter(
        (blog) => blog.author?._id === res.data.user._id,
      );

      setMyBlogs(filteredBlogs);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await blogAxios.delete(`/${id}`);

      console.log(res.data);

      getProfile();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };
  return (
    <>
      <div className="container mt-4">
        <h2>My Profile</h2>

        {user && (
          <div>
            {user.profilePic && (
              <img
                src={user.profilePic}
                alt={user.name}
                width={100}
                height={100}
              />
            )}
            <p>Name:{user.name}</p>
            <p>Email:{user.email}</p>
            <p>Role:{user.role}</p>
            <button onClick={()=>navigate("/update-profile")}>Edit Profile</button>
          </div>
        )}
      </div>
      <hr />

      <h2>My Blogs</h2>
      {myBlogs.length === 0 ? (
        <p>you have not added any blogs yet.</p>
      ) : (
        myBlogs.map((blog) => (
          <div key={blog._id}>
            <h3>{blog.title}</h3>
            <p>{blog.description}</p>
            <p>Category:{blog.category}</p>

            {blog.image && <img src={blog.image} alt={blog.name} width={200} />}

            <button onClick={() => navigate(`/update/${blog._id}`)}>
              Edit
            </button>
            <button onClick={() => handleDelete(blog._id)}>Delete</button>
            
          </div>
        ))
      )}
    </>
  );
};

export default Profile;
