"use client"

import React, { useEffect, useState } from 'react'

const App = () => {
    // 1. We initialize the state as an empty array to hold our users
    const [users, setUsers] = useState([]);
    // 2. We add a loading state for better user experience
    const [loading, setLoading] = useState(true);

    const getUser = async () => {
        try {
            setLoading(true);
            const response = await fetch("http://localhost:3001/api/users");

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // 3. CRITICAL: Update the state with the data from the backend
            setUsers(data); 
            console.log("User Data:", data);

        } catch (error) {
            console.error("Could not fetch user:", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getUser();
    }, []);

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: 'white' }}>
            <h1>User Directory</h1>
            <hr />

            {/* 4. Conditional Rendering: Show a message while data is loading */}
            {loading && <p>Loading users...</p>}

            {/* 5. Mapping: We loop through the users array and create a list item for each */}
            {!loading && users.length > 0 ? (
                <ul>
                    {users.map((user: any) => (
                        <li key={user.id} style={{ marginBottom: '10px' }}>
                            <strong>{user.name}</strong> - ID: {user.id}
                        </li>
                    ))}
                </ul>
            ) : (
                !loading && <p>No users found.</p>
            )}
        </div>
    )
}

export default App