import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import App from "./App";

test("user can send message and receive response", async () => {
  render(<App />);

  const input = screen.getByPlaceholderText(/type a message/i);
  const button = screen.getByText(/send/i);

  fireEvent.change(input, {
    target: { value: "Remember my cat's name is Fluffy" },
  });

  fireEvent.click(button);

  expect(
    screen.getByText("Remember my cat's name is Fluffy")
  ).toBeInTheDocument();

  await waitFor(() =>
    expect(screen.getByText(/Fluffy/i)).toBeInTheDocument()
  );
});