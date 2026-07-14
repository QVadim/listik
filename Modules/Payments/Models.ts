import { TAsyncData } from "../../Common/Redux/AsyncData"

export enum EPaymentStatus {
    EXECUTED = 'EXECUTED',
    REJECTED = 'REJECTED',
    DRAFT = 'DRAFT',
}

export interface IPayment {
    id: string,
    date: string,
    amount: string,
    currency: string,
    payeeName: string,
    status: EPaymentStatus,
};

export interface IPaymentsState {
    payments: TAsyncData<IPayment[]>
};
