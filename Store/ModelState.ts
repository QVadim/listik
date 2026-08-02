/**
 * Корневой тип всего Redux-стора.
 * Каждая фича добавляет сюда свой срез стейта.
 */

import { IPaymentsState } from '../Modules/Payments/Models';
// Фичи добавляются по мере разработки

export interface IAppState {
    payments: IPaymentsState;
}
