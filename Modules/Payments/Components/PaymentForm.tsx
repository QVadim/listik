import React, { useState } from 'react'
import { useActions } from '../../../Common/Hooks';
import { PaymentsActions } from '../Actions/PaymentsActions';
import { EPaymentStatus } from '../Models';

function PaymentForm() {
    const [payeeName, setPayeeName] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const addPayments = useActions(PaymentsActions);

    const handleClick = () => {
        if (payeeName === '' || date === '' || amount === '') {
            alert('Заполните поле');
            return;
        }

        setPayeeName('');
        setDate('');
        setAmount('');

        const formPayment = {
            date,
            payeeName,
            amount,
            id: Date.now().toString(),
            currency: 'RUB',
            status: EPaymentStatus.DRAFT,
        }

        addPayments.addPayment(formPayment);
    }

    return (
        <div>
            <input style={{ margin: '5px', border: '3px solid violet', padding: '3px', borderBottomLeftRadius: '5%' }}
                type="date"
                value={date}
                placeholder={'Введите дату'}
                onChange={(e) => setDate(e.target.value)}
            />
            <input style={{ margin: '5px', border: '3px solid violet', padding: '3px', borderBottomLeftRadius: '5%' }}
                type="text"
                value={amount}
                placeholder={'Введите сумму'}
                onChange={(e) => setAmount(e.target.value)}
            />
            <input style={{ margin: '5px', border: '3px solid violet', padding: '3px', borderBottomLeftRadius: '5%' }}
                type="text"
                value={payeeName}
                placeholder={'Введите имя'}
                onChange={(e) => setPayeeName(e.target.value)}
            />
            <button onClick={() => handleClick()}>Отправить</button>
        </div>
    )
}

export default PaymentForm;
