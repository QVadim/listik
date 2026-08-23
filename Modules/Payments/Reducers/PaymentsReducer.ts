import { createSimpleAsyncParticle, EProcessStatus } from '../../../Common/Redux/AsyncData';
import { IPaymentsState } from '../Models';
import { ActionTypes, IAction } from '../Actions/ActionTypes';

// reducer — сотрудник банка. Читает заявку, обновляет базу данных.
// state — база данных банка. Текущее состояние всех данных.

const initialState: IPaymentsState = {
    payments: createSimpleAsyncParticle(),
};

export const paymentsReducer = (state = initialState, action: IAction): IPaymentsState => {
    switch (action.type) {
        case ActionTypes.FETCH_PAYMENTS_REQUEST: {
            return {
                ...state,
                payments: {
                    ...state.payments,
                    status: EProcessStatus.RUNNING,
                }
            };
        }
        case ActionTypes.FETCH_PAYMENTS_SUCCESS: {
            const { payments = [] } = action.payload || {};
            return {
                ...state,
                payments: {
                    ...state.payments,
                    status: EProcessStatus.SUCCESS,
                    data: payments,
                }
            };
        }
        case ActionTypes.FETCH_PAYMENTS_FAIL: {
            const { errors = [] } = action.payload || {};
            return {
                ...state,
                payments: {
                    ...state.payments,
                    status: EProcessStatus.FAIL,
                    errors
                }
            }
        }
        case ActionTypes.ADD_PAYMENT: {
            const { payment } = action.payload || {};
            return {
                ...state,
                payments: {
                    ...state.payments,
                    data: [payment, ...(state.payments.data || [])],
                }
            };
        }
        case ActionTypes.DELETE_PAYMENT: {
            const { id } = action.payload || {};
            console.log(state);
            return {
                ...state,
                payments: {
                    ...state.payments,
                    data: state.payments.data?.filter((e) => e.id !== id) ?? null,
                }
            };
        }
        default:
            return state;
    }
};
