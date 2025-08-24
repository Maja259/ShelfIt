const API_BASE = "https://www.googleapis.com/books/v1/volumes";

export async function fetchBooks(query = "fiction", startIndex = 0, maxResults = 12) {
  const res = await fetch(`${API_BASE}?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${maxResults}`);
  const data = await res.json();
  return {
    books: data.items || [],
    total: data.totalItems || 0
  };
}

export async function fetchBookById(id) {
  const response = await fetch(`${API_BASE}/${id}`);
  const data = await response.json();
  return data;
}

export async function searchBooks(query) {
  const res = await fetch(`${API_BASE}?q=${encodeURIComponent(query)}`);
  const data = await res.json();
  return data.items || [];
}

export async function getBookDetails(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  const data = await res.json();
  return data;
}
