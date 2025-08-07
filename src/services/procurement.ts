// This is a mock service to simulate a backend for Procurement.
export type RequestStatus = 'Approved' | 'Pending Approval' | 'In Process' | 'Rejected';

export type Request = {
  id: string;
  item: string;
  department: string;
  date: string;
  status: RequestStatus;
};

let requests: Request[] = [
  { id: "REQ-001", item: "10x Dell Laptops", department: "Faculty of IT", date: "2024-05-20", status: "Approved" },
  { id: "REQ-002", item: "50x Lab Chairs", department: "Faculty of Engineering", date: "2024-05-22", status: "Pending Approval" },
  { id: "REQ-003", item: "Chemical Supplies", department: "Faculty of Pharmacy", date: "2024-05-23", status: "In Process" },
  { id: "REQ-004", item: "2x Server Racks", department: "IT", date: "2024-05-24", status: "Rejected" },
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getRequests(): Promise<Request[]> {
  await delay(500);
  return [...requests].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function addRequest(newRequestData: Omit<Request, 'id' | 'date' | 'status'>): Promise<Request> {
  await delay(500);
  const newRequestId = `REQ-00${requests.length + 1}`;
  const newRequest: Request = {
    ...newRequestData,
    id: newRequestId,
    status: 'Pending Approval',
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
