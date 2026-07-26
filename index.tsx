import React from 'react';
import ReactDOM from 'react-dom';
import {Provider} from 'react-redux';
import {store} from './Store';
import {PaymentsList} from './Modules/Payments/Components/PaymentsList';

ReactDOM.render(
    <Provider store={store}>
        <PaymentsList />
    </Provider>,
    document.getElementById('root')
);