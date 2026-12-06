
import api from "./axios";

export async function fetchDestinations() {
  try {
    const response = await api.get("/data/destinations.json");

    if (!Array.isArray(response.data)) {
      throw new Error("The destinations data has an invalid format.");
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching destinations:", error);

    throw new Error(
      error.response?.data?.message ||
        error.message ||
        "Unable to load destinations. Please try again.",
      { cause: error }
    );
  }
}
