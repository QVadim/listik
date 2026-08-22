import React, { useState } from 'react'

export default function PaymentForm() {
    const [payeeName, setPayeeName] = useState<string>('');
    const [date, setDate] = useState<string>('');
    const [amount, setAmount] = useState<string>('');

    const handleClick = () => {
        if (payeeName === '' || date === '' || amount === '') {
            alert('Заполните поле');
            return;
        }

        setPayeeName('');
        setDate('');
        setAmount('');
    }

    return (
        <div>
            <input type="date"
                value={date}
                placeholder={'Введите дату'}
                onChange={(e) => setDate(e.target.value)}
            />
            <input type="text"
                value={amount}
                placeholder={'Введите сумму'}
                onChange={(e) => setAmount(e.target.value)}
            />
            <input type="text"
                value={payeeName}
                placeholder={'Введите имя'}
                onChange={(e) => setPayeeName(e.target.value)}
            />
            <button onClick={() => handleClick()}>Отправить</button>
        </div>
    )
}
