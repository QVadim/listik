import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { store } from './Store';
import { PaymentsList } from './Modules/Payments/Components/PaymentsList';
import PaymentForm from './Modules/Payments/Components/PaymentForm'

ReactDOM.render(
    <Provider store={store}>
        <PaymentForm />
        <PaymentsList />
    </Provider>,
    document.getElementById('root')
);