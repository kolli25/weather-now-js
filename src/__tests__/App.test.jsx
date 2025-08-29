import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { vi } from "vitest"; // import vi for mocks
import App from "../App";

// ✅ Mock fetch globally with Vitest
beforeAll(() => {
  global.fetch = vi.fn();
});

afterEach(() => {
  vi.clearAllMocks();
});

test("Weather App > fetches and displays weather info", async () => {
  // Mock geocoding API response
  global.fetch.mockResolvedValueOnce({
    json: async () => ({
      results: [
        {
          name: "London",
          country: "UK",
          latitude: 51.5072,
          longitude: -0.1276,
          timezone: "Europe/London",
        },
      ],
    }),
  });

  // Mock weather API response
  global.fetch.mockResolvedValueOnce({
    json: async () => ({
      current_weather: {
        temperature: 15,
        windspeed: 10,
        weathercode: 1,
      },
      timezone: "Europe/London",
    }),
  });

  render(<App />);

  // Type city name
  fireEvent.change(screen.getByPlaceholderText(/enter city/i), {
    target: { value: "London" },
  });

  // Click search
  fireEvent.click(screen.getByText(/search/i));

  // ✅ Wait for results
  await waitFor(() =>
    expect(screen.getByText(/London, UK/i)).toBeInTheDocument()
  );

  expect(screen.getByText(/15°C/i)).toBeInTheDocument();
  expect(screen.getByText(/Wind: 10 km\/h/i)).toBeInTheDocument();
});
