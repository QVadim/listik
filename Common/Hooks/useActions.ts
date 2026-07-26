import { useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { Dispatch } from 'redux';
/**
 * Хук для создания экземпляра класса экшенов с привязанным dispatch.
 * Используется в компонентах вместо прямого вызова useDispatch.
 */
export const useActions = <T>(ActionsClass: new (dispatch: Dispatch) => T): T => {
    const dispatch = useDispatch();
    return useMemo(() => new ActionsClass(dispatch), [dispatch]);
};