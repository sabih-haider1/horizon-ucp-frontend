// This is a mock service to simulate a backend.
// In a real application, this would make API calls to a server.
export type RequestStatus = 'Open' | 'In Progress' | 'Resolved';

export type Request = {
  id: string;
  issue: string;
  status: RequestStatus;
  date: string;
  type?: string;
  location?: string;
};

let requests: Request[] = [
  { id: "TKT-001", issue: "Wi-Fi not working in library", status: "Resolved", date: "2024-05-20", type: "network", location: "Library" },
  { id: "TKT-002", issue: "Projector not connecting", status: "In Progress", date: "2024-05-22", type: "hardware", location: "C-301" },
  { id: "TKT-003", issue: "Portal password reset", status: "Open", date: "2024-05-23", type: "login", location: "N/A" },
];

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getRequests(): Promise<Request[]> {
  await delay(500); // Simulate API call latency
  // Return a copy to prevent direct mutation
  return [...requests].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function addRequest(newRequestData: Omit<Request, 'id' | 'date' | 'status'>): Promise<Request> {
    await delay(500);
    const newTicketId = `TKT-00${requests.length + 1}`;
    const newRequest: Request = {
        ...newRequestData,
        id: newTicketId,
        status: 'Open',
        date: new Date().toISOString().split('T')[0],
    };
    requests = [newRequest, ...requests];
    return newRequest;
}

export async function updateRequestStatus(id: string, status: RequestStatus): Promise<Request> {
  await delay(200);
  const requestIndex = requests.findIndex(r => r.id === id);
  if (requestIndex === -1) {
    throw new Error("Request not found");
  }
  requests[requestIndex].status = status;
  return requests[requestIndex];
}
