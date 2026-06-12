const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2603-Chase";
const API_URL = `${BASE}${COHORT}/guests`;

export async function getGuests() {
  try {
    const response = await fetch(API_URL);
    const result = await response.json();
    console.log(result);
    return result.data;
  } catch (error) {
    console.error("There was an error fetching guests /GET", error);
  }
}

export async function getSingleGuest(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error("There was an error fetching guest /GET", error);
  }
}
