async function loadUsers() {
  // Wait for fetch to finish so response is the resolved Response object.
  const response = await fetch('https://jsonplaceholder.typicode.com/users');

  // Call json() and await it to get parsed user data.
  const data = await response.json();

  // Use getElementById to select the <ul id="user-list"> element.
  const list = document.getElementById('user-list');

  data.forEach((user) => {
    // createElement needs a string tag name.
    const item = document.createElement('li');

    // Use assignment to set the list item text.
    item.textContent = user.name;

    list.appendChild(item);
  });
}

// Invoke the function with parentheses so it actually runs.
loadUsers();
