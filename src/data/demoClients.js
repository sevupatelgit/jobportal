const usersKey = "jobconnect-users";
const seededKey = "jobconnect-demo-clients-seeded-v2";

const demoClients = [
  "Aarav Sharma",
  "Anaya Patel",
  "Vivaan Shah",
  "Diya Mehta",
  "Aditya Verma",
  "Isha Desai",
  "Arjun Rao",
  "Saanvi Joshi",
  "Reyansh Gupta",
  "Myra Nair",
  "Krish Malhotra",
  "Kiara Reddy"
].map((name, index) => {
  const number = String(index + 1).padStart(2, "0");

  return {
    id: `demo-client-${number}`,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
    phone: `00000000${String(index + 1).padStart(2, "0")}`,
    role: "Job Seeker",
    createdAt: "2026-01-01T00:00:00.000Z",
    isDemo: true
  };
});

export function seedDemoClients() {
  if (localStorage.getItem(seededKey) === "true") return;

  const storedUsers = localStorage.getItem(usersKey);
  const users = storedUsers === null ? [] : JSON.parse(storedUsers);

  if (!Array.isArray(users)) {
    throw new Error("Stored client data must be an array.");
  }

  const demoClientsById = new Map(
    demoClients.map((client) => [client.id, client])
  );
  const updatedUsers = users.map((user) => {
    const demoClient = demoClientsById.get(user.id);
    return user.isDemo && demoClient
      ? { ...user, email: demoClient.email }
      : user;
  });
  const existingIds = new Set(updatedUsers.map((user) => user.id));
  const newDemoClients = demoClients.filter(
    (client) => !existingIds.has(client.id)
  );

  localStorage.setItem(
    usersKey,
    JSON.stringify([...updatedUsers, ...newDemoClients])
  );
  localStorage.setItem(seededKey, "true");
}
