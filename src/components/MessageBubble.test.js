import { render, screen } from "@testing-library/react";
import MessageBubble from "./MessageBubble";

describe("MessageBubble", () => {
  test("renders user message", () => {
    render(<MessageBubble role="user" text="Hello" />);
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  test("renders agent message", () => {
    render(<MessageBubble role="agent" text="Hi there" />);
    expect(screen.getByText("Hi there")).toBeInTheDocument();
  });

  test("renders error message with error style", () => {
    render(
      <MessageBubble role="agent" text="Error occurred" isError={true} />
    );

    const message = screen.getByText("Error occurred");
    expect(message).toBeInTheDocument();
    expect(message.className).toMatch(/red/);
  });
});