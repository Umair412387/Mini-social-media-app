console.log("js connected");


// ---------------- Login/Signup ----------------
const signupForm = document.getElementById('signup-form');
const loginForm = document.getElementById('login-form');
const authContainer = document.getElementById('auth-container');
const appContainer = document.getElementById('app-container');
const showLogin = document.getElementById('show-login');
const showSignup = document.getElementById('show-signup');
const signupBtn = document.getElementById('signup-btn');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');

showLogin.addEventListener('click', () => { signupForm.style.display='none'; loginForm.style.display='block'; });
showSignup.addEventListener('click', () => { loginForm.style.display='none'; signupForm.style.display='block'; });

signupBtn.addEventListener('click', () => {
  const username = document.getElementById('signup-username').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value.trim();
  if(!username || !email || !password){ alert("Fill all fields!"); return; }

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  if(users.some(u=>u.email===email)){ alert("Email already exists!"); return; }

  users.push({username,email,password});
  localStorage.setItem('users', JSON.stringify(users));
  alert("Signup successful!");
  signupForm.style.display='none';
  loginForm.style.display='block';
});

loginBtn.addEventListener('click', () => {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value.trim();
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u=>u.email===email && u.password===password);
  if(!user){ alert("Invalid email or password!"); return; }

  alert(`Welcome ${user.username}!`);
  authContainer.style.display='none';
  appContainer.style.display='block';
});

logoutBtn.addEventListener('click', () => {
  appContainer.style.display='none';
  authContainer.style.display='block';
});

// ---------------- Social Media App ----------------
const feed = document.getElementById('feed');
const postBtn = document.getElementById('post-btn');
const postText = document.getElementById('post-text');
const postImage = document.getElementById('post-image');
const searchBar = document.getElementById('search-bar');
const sortFilter = document.getElementById('sort-filter');

// Create Post
postBtn.addEventListener('click', () => {
  const text = postText.value.trim();
  const imageUrl = postImage.value.trim();
  if(!text && !imageUrl) { alert("Post cannot be empty!"); return; }

  const postDiv = document.createElement('div');
  postDiv.classList.add('post');
  const now = new Date();
  postDiv.dataset.time = now.toISOString();

  let postContent = `<p class="post-text">${text}</p>`;
  if(imageUrl) postContent += `<img src="${imageUrl}" alt="Post Image">`;
  postContent += `<p class="post-date">${now.toLocaleString()}</p>
                  <button class="like-btn">❤️ <span class="like-count">0</span></button>
                  <button class="delete-btn">Delete</button>
                  <div class="comment-section">
                    <input type="text" class="comment-input" placeholder="Write a comment...">
                    <button class="comment-btn">Comment</button>
                    <div class="comments-list"></div>
                  </div>`;
  postDiv.innerHTML = postContent;
  feed.prepend(postDiv);
  postText.value = '';
  postImage.value = '';
});

// Like, Delete, Comment
document.addEventListener('click', function(e) {
  if(e.target.classList.contains('like-btn')){
    const likeCountSpan = e.target.querySelector('.like-count');
    let count = parseInt(likeCountSpan.textContent);
    if(e.target.classList.contains('liked')){
      count--;
      e.target.classList.remove('liked');
    } else {
      count++;
      e.target.classList.add('liked');
    }
    likeCountSpan.textContent = count;
  }

  if(e.target.classList.contains('delete-btn')){
    const confirmDelete = confirm("Are you sure you want to delete this post?");
    if(confirmDelete){
      const post = e.target.closest('.post');
      post.remove();
    }
  }

  if(e.target.classList.contains('comment-btn')){
    const post = e.target.closest('.post');
    const input = post.querySelector('.comment-input');
    const commentText = input.value.trim();
    if(!commentText) return;

    const commentsList = post.querySelector('.comments-list');
    const commentDiv = document.createElement('div');
    commentDiv.classList.add('comment');
    commentDiv.textContent = commentText;
    commentsList.appendChild(commentDiv);

    input.value = '';
  }
});

// Search Posts
searchBar.addEventListener('input', function() {
  const searchText = searchBar.value.toLowerCase();
  const posts = feed.getElementsByClassName('post');
  for (let post of posts) {
    const postTextContent = post.querySelector('.post-text').textContent.toLowerCase();
    post.style.display = postTextContent.includes(searchText) ? 'block' : 'none';
  }
});

// Sort & Filter
sortFilter.addEventListener('change', function() {
  const posts = Array.from(feed.getElementsByClassName('post'));
  posts.sort((a,b) => {
    const timeA = new Date(a.dataset.time);
    const timeB = new Date(b.dataset.time);
    return sortFilter.value === 'latest' ? timeB - timeA : timeA - timeB;
  });
  posts.forEach(post => feed.appendChild(post));
});

const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  // Update button icon & text
  if(document.body.classList.contains('light-mode')){
    themeToggle.textContent = "🌙 Dark Mode";
    // Update all dynamic elements
    updateElementsTheme('add');
  } else {
    themeToggle.textContent = "☀️ Light Mode";
    updateElementsTheme('remove');
  }
});



