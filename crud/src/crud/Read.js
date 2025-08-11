import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const Read = () => {
  const { id } = useParams(); // Getting user ID from the URL
  const navigate = useNavigate();
  
  // Initialize state for a single user
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch data for the specific user
    axios
      .get(`http://localhost:3800/users/${id}`) // Fetch user by ID
      .then(res => {
        setUserData(res.data); // Set the fetched user data
        setLoading(false); // Done loading
      })
      .catch(err => {
        setError(err); // Handle error
        setLoading(false); // Done loading even if there's an error
      });
  }, [id]); // Effect runs when the user ID changes

  // Show loading state while fetching
  if (loading) return <div>Loading...</div>;

  // Show error if something goes wrong
  if (error) return <div>Error loading user data: {error.message}</div>;

  // Show user data if it's fetched successfully
  return (
    <div className="container">
      <div className="container p-5">
        <p>{userData?.id}</p> {/* Use optional chaining to avoid errors if userData is null */}
        <p>{userData?.name}</p>
        <p>{userData?.email}</p>
        <Link to="/">Back</Link>
      </div>
    </div>
  );
};

export default Read;
