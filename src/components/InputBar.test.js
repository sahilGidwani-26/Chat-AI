import { render, screen, fireEvent } from "@testing-library/react";
import InputBar from "./InputBar";

describe("InputBar", () => {
  test("renders input and send button", () => {
    render(<InputBar onSend={jest.fn()} />);

    expect(screen.getByPlaceholderText(/type a message/i)).toBeInTheDocument();
    expect(screen.getByText(/send/i)).toBeInTheDocument();
  });

  test("calls onSend when form is submitted", () => {
    const mockSend = jest.fn();
    render(<InputBar onSend={mockSend} />);

    const input = screen.getByPlaceholderText(/type a message/i);
    const button = screen.getByText(/send/i);

    fireEvent.change(input, { target: { value: "Hello" } });
    fireEvent.click(button);

    expect(mockSend).toHaveBeenCalledWith("Hello");
  });

  test("does not send empty message", () => {
    const mockSend = jest.fn();
    render(<InputBar onSend={mockSend} />);

    const button = screen.getByText(/send/i);
    fireEvent.click(button);

    expect(mockSend).not.toHaveBeenCalled();
  });
});