import { Dispatch } from 'redux';
import { ActionTypes } from './ActionTypes';
import { IPayment } from '../Models';

// action — это заявка клиента. 
// В ней написано что хочет клиент (type) и данные (payload).
// dispatch — клиент подаёт заявку на стойку.

export class PaymentsActions {
    private dispatch: Dispatch;

    constructor(dispatch: Dispatch) {
        this.dispatch = dispatch;
    }

    fetchPayments = async (): Promise<void> => {
        // 1. REQUEST — запрос улетел
        this.dispatch({ type: ActionTypes.FETCH_PAYMENTS_REQUEST });

        try {
            // 2. Заглушка вместо реального запроса
            const data: IPayment[] = [] // заглушка, позже заменим на fetch/http-client

            // 3. SUCCESS — данные пришли
            this.dispatch({ type: ActionTypes.FETCH_PAYMENTS_SUCCESS, payload: { payments: data } });
        } catch (error) {
            // 4. FAIL — ошибка
            this.dispatch({type: ActionTypes.FETCH_PAYMENTS_FAIL, payload: {errors: [(error as Error).message]}});
        }
    }
}
