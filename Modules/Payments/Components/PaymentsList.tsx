/*

[]        → запустить один раз при монтировании
[value]   → запускать каждый раз когда value меняется
без []    → запускать при каждом рендере

*/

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

    const deletePayments = (id: string): any => {
        actions.deletePayment(id);
    };

    // если грузится — показываем лоадер и выходим
    if (status === EProcessStatus.RUNNING) {
        return <div>Загрузка...</div>;
    }

    // если ошибка — показываем ошибку и выходим
    if (status === EProcessStatus.FAIL) {
        return <div>ошибка</div>;
    }

    // если успех — показываем таблицу
    if (status === EProcessStatus.SUCCESS) {
        return (
            <div>
                {data ? (
                    data.map((payment, index) => {
                        return (
                            <div style={{ border: '5px solid orange', display: 'flex', margin: '5px', width: '200px' }}>
                                <ul key={index}>
                                    <li>{payment.date}</li>
                                    <li>{payment.payeeName}</li>
                                    <li>{payment.amount}</li>
                                    <li>{payment.status}</li>
                                </ul>
                                <button
                                    onClick={() => confirm('Вы уверены что хотите удалить платеж?') === true && deletePayments(payment.id)}
                                    style={{ border: '2px solid green', backgroundColor: '#d8b4fe', width: '30px', height: '30px', margin: '10px', textAlign: 'center', lineHeight: '30px', cursor: 'pointer' }}>
                                    &#x2717;
                                </button>
                            </div>
                        )
                    })) : (
                    <h2>Платеж не найден!</h2>
                )}
            </div>
        )
    }

    // по умолчанию — ничего
    return null;
};
