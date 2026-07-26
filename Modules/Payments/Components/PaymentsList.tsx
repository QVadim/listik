import React, { useEffect } from 'react';
import { useShallowEqualSelector } from '../../../Common/Hooks/useShallowEqualSelector';
import { useActions } from '../../../Common/Hooks/useActions';
import { PaymentsActions } from '../Actions/PaymentsActions';
import { EProcessStatus } from '../../../Common/Redux/AsyncData';
import { IAppState } from '../../../Store/ModelState';

export const PaymentsList = () => {
    const { status, data, errors } = useShallowEqualSelector(
        (state: IAppState) => state.payments.payments
    );

    const actions = useActions(PaymentsActions);

    useEffect(() => {
        actions.fetchPayments();
    }, []);

    // если грузится — показываем лоадер и выходим
    if (status === EProcessStatus.RUNNING) {
        return <div>Загрузка...</div>;
    }

    // если ошибка — показываем ошибку и выходим
    if (status === EProcessStatus.FAIL) {

        const errorsA = ['Сервер недоступен', 'Попробуйте позже']
        return (
            <div>
                {errors ? :}
            </div>
        );
    }

    // если успех — показываем таблицу
    if (status === EProcessStatus.SUCCESS) {
        return <div>Список платежей</div>;
    }

    // по умолчанию — ничего
    return null;
};
