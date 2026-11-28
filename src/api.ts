import type { Answers } from "./model";

export interface InquiryRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  email: string;
  willing: string;
  status: "new" | "noted" | "invited" | "closed";
  answers: Answers;
}

const KEY = "ayn-host-key";

export function getHostKey() {
  return sessionStorage.getItem(KEY) || "";
}

export function setHostKey(key: string) {
  sessionStorage.setItem(KEY, key.trim());
}

export async function saveInquiry(record: InquiryRecord) {
  const response = await fetch("/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });
  if (!response.ok) throw new Error("The host copy could not be stored.");
}

export async function loadInquiries(key: string) {
  const response = await fetch("/api/inquiries", {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (response.status === 401) throw new Error("key");
  if (!response.ok) throw new Error("The ledger could not be opened.");
  return (await response.json()) as InquiryRecord[];
}

export async function patchInquiry(key: string, id: string, status: InquiryRecord["status"]) {
  const response = await fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!response.ok) throw new Error("The ledger could not be updated.");
}

export async function deleteInquiry(key: string, id: string) {
  const response = await fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!response.ok) throw new Error("The entry could not be removed.");
}
