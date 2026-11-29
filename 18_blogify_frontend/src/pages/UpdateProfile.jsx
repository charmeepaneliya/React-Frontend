import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import userAxios from '../api/userAxios';

const UpdateProfile = () => {
    const navigate = useNavigate();
    const [user,setUser] = useState({
        name:"",
        phone:"",
        address:"",
    });

    const [profilePic,setProfilePic] = useState(null);

    const getProfile = async () => {
        try {
            const res = await userAxios.post("/authLogin");

            setUser({
                name: res.data.user.name || "",
                phone: res.data.user.phone || "",
                address: res.data.user.address || "",
            });
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value,
        });
    };

     const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();

            formData.append("name", user.name);
            formData.append("phone", user.phone);
            formData.append("address", user.address);

            if (profilePic) {
                formData.append("profilePic", profilePic);
            }

            const res = await userAxios.patch(
                "/update",
                formData
            );

            console.log(res.data);

            alert("Profile updated successfully!");

            navigate("/profile");

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };
  return (
    <>
      <div className="container mt-4">
            <h2>Update Profile</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Name</label>
                    <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>

                <div className="mb-3">
                    <label>Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={user.phone}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>

                <div className="mb-3">
                    <label>Address</label>
                    <input
                        type="text"
                        name="address"
                        value={user.address}
                        onChange={handleChange}
                        className="form-control"
                    />
                </div>

                <div className="mb-3">
                    <label>Profile Picture</label>
                    <input
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={(e) =>
                            setProfilePic(e.target.files[0])
                        }
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Update Profile
                </button>

                <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={() => navigate("/profile")}
                >
                    Cancel
                </button>
            </form>
        </div>
    </>
  )
}

export default UpdateProfile
