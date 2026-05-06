import axios from "axios";

const BASE_URL = "https://openlibrary.org";


export function getCoverUrl(coverId, size = "M") {
  if (!coverId) return "https://placehold.co/200x300?text=No+Cover";
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}


export async function searchBooks(query) {
  const response = await axios.get(`${BASE_URL}/search.json`, {
    params: {
      q: query,
      limit: 20,
      fields: "key,title,author_name,cover_i,first_publish_year,subject,ratings_average"
    }
  });
  return response.data.docs;
}


export async function getBooksBySubject(subject, limit = 12) {
  const response = await axios.get(`${BASE_URL}/subjects/${subject}.json`, {
    params: { limit }
  });
  return response.data.works;
}


export async function getBookDetails(workKey) {
  const response = await axios.get(`${BASE_URL}${workKey}.json`);
  return response.data;
}


export async function getAuthorDetails(authorKey) {
  const response = await axios.get(`${BASE_URL}${authorKey}.json`);
  return response.data;
}