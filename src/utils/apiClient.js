// A shared HTTP helper; retries are triggered explicitly by the user.
export async function getJSON(url, signal) {
  const response = await (signal ? fetch(url, { signal }) : fetch(url));
  if (!response.ok) throw new Error('Open Library returned an error');
  return response.json();
}
