import { render, screen } from "@testing-library/react";
import ChatWindow from "./ChatWindow";

test("renders messages", () => {
  const messages = [{ role: "user", text: "Hello" }];
  render(<ChatWindow messages={messages} />);

  expect(screen.getByText("Hello")).toBeInTheDocument();
});