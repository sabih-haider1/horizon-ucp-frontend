'use server';

export type RequestStatus = 'Pending' | 'Scheduled' | 'Completed';

export type Request = {
  id: string;
  studentName: string;
  studentId: string;
  type: string;
  reason: string;
  date: string;
  status: RequestStatus;
};

let requests: Request[] = [
  { id: "APP-001", studentName: "Muhammad Ahmad", studentId: "L1F22BSSE007", type: "Academic Advising", reason: "Need help planning my courses for next semester.", date: "2024-05-28", status: "Scheduled" },
  { id: "APP-002", studentName: "Ayesha Siddiqa", studentId: "L1F21BBA012", type: "Career Counseling", reason: "Want to discuss internship opportunities.", date: "2024-04-15", status: "Completed" },
  { id: "APP-003", studentName: "Bilal Khan", studentId: "L1F20PHARM05", type: "Personal Counseling", reason: "Feeling stressed about exams.", date: "2024-05-30", status: "Pending" },
  { id: "APP-004", studentName: "Fatima Ali", studentId: "L1F23BSEE031", type: "Other Inquiry", reason: "Question about university policy.", date: "2024-05-31", status: "Pending" },
];

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getCounselingRequests(): Promise<Request[]> {
  await delay(500);
  return [...requests].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function addCounselingRequest(newRequestData: Omit<Request, 'id' | 'date' | 'status' | 'studentName' | 'studentId'>): Promise<Request> {
  await delay(500);
  const newRequestId = `APP-00${requests.length + 1}`;
  const newRequest: Request = {
    ...newRequestData,
    id: newRequestId,
    studentName: 'Muhammad Ahmad', // Mocked for student view
    studentId: 'L1F22BSSE007', // Mocked for student view
    status: 'Pending',
    date: new Date().toISOString().split('T')[0],
  };
  requests.unshift(newRequest);
  return newRequest;
}

export async function updateCounselingRequestStatus(id: string, status: RequestStatus): Promise<Request> {
  await delay(200);
  const requestIndex = requests.findIndex(r => r.id === id);
  if (requestIndex === -1) {
    throw new Error("Request not found");
  }
  requests[requestIndex].status = status;
  return requests[requestIndex];
}
