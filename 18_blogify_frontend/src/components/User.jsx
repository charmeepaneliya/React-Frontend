import React, { useEffect, useState } from "react";
import userAxios from "../api/userAxios";
import { Button, Card, Container, Image, Table } from "react-bootstrap";

const User = () => {
  const [users, setUsers] = useState([]);

  const getAllusers = async () => {
    try {
      const res = await userAxios("/allUsers");

      console.log(res.data);

      setUsers(res.data.user);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getAllusers();
  }, []);

  const handleDelete = async (id) =>{
    try {
      const res = await userAxios.delete(
        `/admin/deleteUser/${id}`
      );
      console.log(res.data);

      alert("User deleted sucessfully!");
      await getAllusers();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }
  return (
    <Container className="blogify-page">
      <div className="blogify-section-heading">
        <div>
          <span className="blogify-eyebrow">Administration</span>
          <h1>User management</h1>
          <p>Review and manage the people in your Blogify community.</p>
        </div>
      </div>
      <Card className="blogify-table-card">
        <Card.Body className="p-0">
          <div className="table-responsive">
            <Table hover responsive className="blogify-user-table mb-0">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Profile pic</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th colSpan={2}>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((user, index) => (
                    <tr key={user._id}>
                      <td>{index + 1}</td>
                      <td>
                        {user.profilePic && (
                          <Image
                            src={user.profilePic}
                            alt={user.name}
                            width={48}
                            height={48}
                            roundedCircle
                            className="blogify-user-avatar"
                          />
                        )}
                      </td>
                      <td className="fw-semibold">{user.name}</td>
                      <td>{user.email}</td>
                      <td><span className="blogify-role">{user.role}</span></td>
                      <td>
                        <Button onClick={()=>handleDelete(user._id)} variant="outline-danger" size="sm">
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="blogify-table-empty">No users found</td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default User;
