const labels = {
  blocked: "Needs input",
  working: "Working",
  done: "Done",
  idle: "Idle",
};

export const summarizeAgents = (agents) =>
  Object.entries(labels).map(([status, label]) => ({
    status,
    label,
    count: agents.filter((agent) => agent.status === status).length,
  }));
