import {createStore, combineReducers, applyMiddleware} from 'redux';
import thunk from 'redux-thunk';
import {paymentsReducer} from '../Modules/Payments/Reducers/PaymentsReducer';
import {IAppState} from './ModelState';

const rootReducer = combineReducers<IAppState>({
    payments: paymentsReducer,
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
