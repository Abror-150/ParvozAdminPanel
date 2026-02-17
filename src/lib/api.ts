import axios from "axios";
import { ContactMessage } from "@/lib/types";

const API_URL = "https://api.parvozcompany.uz/contact-messages";

export const fetchContactMessages = async (): Promise<ContactMessage[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const deleteContactMessage = async (id: string) => {
  await axios.delete(`${API_URL}/${id}`);
};
