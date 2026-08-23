import { Dispatch } from 'redux';
import { ActionTypes } from './ActionTypes';
import { EPaymentStatus, IPayment } from '../Models';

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
            const data: IPayment[] = [
                {
                    id: '1',
                    date: '2026-07-01',
                    amount: '15000',
                    currency: 'RUB',
                    payeeName: 'ООО Ромашка',
                    status: EPaymentStatus.EXECUTED,
                }, {
                    id: '2',
                    date: '2026-07-01',
                    amount: '15000',
                    currency: 'RUB',
                    payeeName: 'ООО Ромашка',
                    status: EPaymentStatus.EXECUTED,
                }
                , {
                    id: '3',
                    date: '2026-07-01',
                    amount: '15000',
                    currency: 'RUB',
                    payeeName: 'ООО Ромашка',
                    status: EPaymentStatus.EXECUTED,
                }
                , {
                    id: '4',
                    date: '2026-07-01',
                    amount: '15000',
                    currency: 'RUB',
                    payeeName: 'ООО Ромашка',
                    status: EPaymentStatus.EXECUTED,
                }
                , {
                    id: '5',
                    date: '2026-07-01',
                    amount: '15000',
                    currency: 'RUB',
                    payeeName: 'ООО Ромашка',
                    status: EPaymentStatus.EXECUTED,
                }
            ]

            // 3. SUCCESS — данные пришли
            this.dispatch({ type: ActionTypes.FETCH_PAYMENTS_SUCCESS, payload: { payments: data } });
        } catch (error) {
            // 4. FAIL — ошибка
            this.dispatch({ type: ActionTypes.FETCH_PAYMENTS_FAIL, payload: { errors: [(error as Error).message] } });
        }
    }

    addPayment = (payment: IPayment): void => {
        this.dispatch({ type: ActionTypes.ADD_PAYMENT, payload: { payment } });
    }

    deletePayment = (id: string): void => {
        this.dispatch({ type: ActionTypes.DELETE_PAYMENT, payload: { id } })
    }
}
