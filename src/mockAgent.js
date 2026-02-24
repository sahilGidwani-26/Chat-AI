let memory = {};

export async function mockAgentResponse(prompt) {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Calculator logic
  if (
    prompt.toLowerCase().includes("calculate") ||
    prompt.toLowerCase().includes("what is 10 plus 5")
  ) {
    return {
      chosen_tool: "calculator",
      response: { result: 15 },
    };
  }

  // Memory save
  if (prompt.includes("Remember my cat's name is Fluffy")) {
    memory["cat_name"] = "Fluffy";

    return {
      chosen_tool: "memory_save",
      response: {
        key: "cat_name",
        value: "Fluffy",
        status: "saved",
      },
    };
  }

  // Memory read
  if (prompt.includes("What is my cat's name?")) {
    return {
      chosen_tool: "memory_read",
      response: {
        key: "cat_name",
        value: memory["cat_name"] || null,
      },
    };
  }

  // Fallback
  return {
    error: "I do not have a tool for that.",
  };
}