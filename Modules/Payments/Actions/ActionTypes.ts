export const ActionTypes = {
    FETCH_PAYMENTS_REQUEST: 'Payments/FETCH_PAYMENTS_REQUEST',
    FETCH_PAYMENTS_SUCCESS: 'Payments/FETCH_PAYMENTS_SUCCESS',
    FETCH_PAYMENTS_FAIL: 'Payments/FETCH_PAYMENTS_FAIL',
    ADD_PAYMENT: 'Payments/ADD_PAYMENT',
    DELETE_PAYMENT: 'Payments/DELETE_PAYMENT',
}

export interface IAction {
    type: string;
    payload?: Record<string, any>;
}
