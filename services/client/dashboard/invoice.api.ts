import { invoicesSchema } from "@/schema/client/reservation/invoice.schema";
import API_ENDPOINTS from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

type AddExpenseIncomePayload = {
    reservation: number,
    amount: number,
    message: string,
}

type BothIncomeExpensePayload = {
    income_amount: number,
    expense_amount: number,
    income_message: string,
    expense_message: string,
}


export const getInvoices = async (id: number) => {
	const response = await apiClient.get(`${API_ENDPOINTS.INVOICE.BASE}${id}/invoice-of-reservation/`)
	const result = invoicesSchema.safeParse(response.data.data);

if (!result.success) {
  console.error("Zod errors:", result.error.format());
  console.error("Raw issues:", result.error.issues);
  return null;
}

return result.data;
}

export const addExpense = async (payload: AddExpenseIncomePayload) => {
	const response = await apiClient.post(`${API_ENDPOINTS.INVOICE.BASE}add-expense/`,payload)
	return response;
}

export const addIncome = async (payload: AddExpenseIncomePayload) => {
	const response = await apiClient.post(`${API_ENDPOINTS.INVOICE.BASE}add-income/`,payload)
	return response;
}

export const addIncomeAndExpense = async (payload: BothIncomeExpensePayload,id:number) => {
	const response = await apiClient.post(`${API_ENDPOINTS.INVOICE.BASE}${id}/add-income-and-expense/`,payload)
	return response;
}

