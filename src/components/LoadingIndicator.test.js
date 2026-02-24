import { render } from "@testing-library/react";
import LoadingIndicator from "./LoadingIndicator";

test("renders typing indicator", () => {
  const { container } = render(<LoadingIndicator />);
  expect(container.querySelectorAll("span").length).toBeGreaterThan(0);
});