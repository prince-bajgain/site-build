import { invoiceSchema } from "@/schema/client/reservation/invoice.schema";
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
}


export const getInvoice = async (id: number) => {
	const response = await apiClient.get(`${API_ENDPOINTS.INVOICE.BASE}${id}/invoice-of-reservation/`)
	const parsedInvoices = invoiceSchema.parse(response.data);
    return parsedInvoices;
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

