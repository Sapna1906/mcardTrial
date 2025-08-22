document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const fetchUsersBtn = document.getElementById('fetch-users-btn');
    const userDataContainer = document.getElementById('user-data-container');
    
    // CHANGE 1: Update the base URL to use port 4000 and the correct base path.
    const API_URL = 'http://localhost:4000/api/v1'; 

    // Handle user signup
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        try {
            // CHANGE 2: Update the signup endpoint to match your user routes.
            // Assumes your signup route is `/signup` in `userRoute.js`.
            const response = await fetch(`${API_URL}/auth/signup`, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Network response was not ok');
            }
            
            const result = await response.json();
            alert('Signup successful!');
            signupForm.reset();
            fetchUsers(); // Refresh user list

        } catch (error) {
            alert('Signup failed: ' + error.message);
        }
    });

    // Function to fetch and display users
    const fetchUsers = async () => {
        try {
            // CHANGE 3: Update the endpoint to fetch users.
            // This assumes you have a GET route like `/getallusers` in `userRoute.js`.
            const response = await fetch(`${API_URL}/auth/getallusers`); 
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to fetch users');
            }
            const result = await response.json();
            
            userDataContainer.innerHTML = ''; // Clear previous content
            
            // Assuming the backend returns an array of users inside a 'data' property
            if (!result.data || result.data.length === 0) {
                userDataContainer.innerHTML = '<p>No users found.</p>';
                return;
            }

            const userList = document.createElement('ul');
            userList.style.cssText = 'list-style: none; padding: 0;';

            result.data.forEach(user => {
                const listItem = document.createElement('li');
                listItem.textContent = `Name: ${user.name}, Email: ${user.email}`;
                listItem.style.marginBottom = '8px';
                userList.appendChild(listItem);
            });
            userDataContainer.appendChild(userList);

        } catch (error) {
            userDataContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
        }
    };

    // Event listener for the fetch button
    fetchUsersBtn.addEventListener('click', fetchUsers);
});