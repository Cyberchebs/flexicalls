

const BASE_URL = 'https://jsonplaceholder.typicode.com';

function log(label, method, data) {
  const out = document.getElementById('console-output');
  const methodColors = {
    GET: '\x1b[32m', POST: '\x1b[34m', PUT: '\x1b[33m', DELETE: '\x1b[31m'
  };

  const timestamp = new Date().toLocaleTimeString();
  const divider = '─'.repeat(48);

  const entry = [
    `[${timestamp}] ${method} — ${label}`,
    divider,
    JSON.stringify(data, null, 2),
    ''
  ].join('\n');

  out.textContent = entry + (out.textContent === '// Responses from the API will appear here...' ? '' : '\n' + out.textContent);
}

function logError(label, error) {
  const out = document.getElementById('console-output');
  const timestamp = new Date().toLocaleTimeString();
  const entry = `[${timestamp}] ERROR — ${label}\n${'─'.repeat(48)}\n${error}\n\n`;
  out.textContent = entry + out.textContent;
}

// ── Clear console ─────────────────────────────────────────────
document.getElementById('clear-console').addEventListener('click', () => {
  document.getElementById('console-output').textContent = '// Responses from the API will appear here...';
});


// ============================================================
//  1. GET — Fetch all posts
//     Method:  GET
//     URL:     /posts
//     Body:    none
// ============================================================
async function getAllPosts() {
  try {
    // fetch() with no options defaults to GET
    const response = await fetch(`${BASE_URL}/posts`);

    // Check the response was successful (status 200–299)
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    // Parse the JSON body from the response
    const posts = await response.json();

    // Show only the first 5 to keep the output readable
    log('GET all posts (showing first 5)', 'GET', posts.slice(0, 5));

  } catch (error) {
    logError('GET all posts', error.message);
  }
}


// ============================================================
//  2. GET — Fetch a single post by ID
//     Method:  GET
//     URL:     /posts/:id
//     Body:    none
// ============================================================
async function getOnePost() {
  const id = document.getElementById('get-id').value || 1;

  try {
    // The ID goes directly in the URL path
    const response = await fetch(`${BASE_URL}/posts/${id}`);

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const post = await response.json();

    log(`GET post #${id}`, 'GET', post);

  } catch (error) {
    logError(`GET post #${id}`, error.message);
  }
}


// ============================================================
//  3. POST — Create a new post
//     Method:  POST
//     URL:     /posts
//     Body:    JSON with title, body, userId
//     Headers: Content-Type must be set to application/json
// ============================================================
async function createPost() {
  const title = document.getElementById('post-title').value || 'My new post';
  const body  = document.getElementById('post-body').value  || 'Post content here.';

  try {
    const response = await fetch(`${BASE_URL}/posts`, {
      method: 'POST',                           // Tell the server we're creating
      headers: {
        'Content-Type': 'application/json'      // Tell the server we're sending JSON
      },
      body: JSON.stringify({                    // Convert our JS object to a JSON string
        title:  title,
        body:   body,
        userId: 1
      })
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const newPost = await response.json();      // Server returns the created resource

    log('POST — new post created', 'POST', newPost);

  } catch (error) {
    logError('POST create post', error.message);
  }
}


// ============================================================
//  4. PUT — Update (replace) an existing post
//     Method:  PUT
//     URL:     /posts/:id
//     Body:    JSON with the full updated resource
//     Note:    PUT replaces the whole resource (vs PATCH which is partial)
// ============================================================
async function updatePost() {
  const id    = document.getElementById('put-id').value    || 1;
  const title = document.getElementById('put-title').value || 'Updated post title';

  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'PUT',                            // Tell the server we're replacing
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        id:     Number(id),
        title:  title,
        body:   'This post has been fully updated via PUT.',
        userId: 1
      })
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const updated = await response.json();

    log(`PUT — post #${id} updated`, 'PUT', updated);

  } catch (error) {
    logError(`PUT post #${id}`, error.message);
  }
}


// ============================================================
//  5. DELETE — Remove a post by ID
//     Method:  DELETE
//     URL:     /posts/:id
//     Body:    none
//     Note:    Server returns 200 with an empty object {} on success
// ============================================================
async function deletePost() {
  const id = document.getElementById('delete-id').value || 1;

  try {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
      method: 'DELETE'                          // No body needed for DELETE
    });

    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    // DELETE usually returns an empty body; parse it anyway
    const result = await response.json();

    log(`DELETE — post #${id} removed (status ${response.status})`, 'DELETE', {
      message: `Post #${id} deleted successfully`,
      status:  response.status,
      body:    result
    });

  } catch (error) {
    logError(`DELETE post #${id}`, error.message);
  }
}