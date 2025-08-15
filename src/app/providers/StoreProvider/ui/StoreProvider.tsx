import type {ReactNode} from "react";
import {store} from "../config/store.ts";
import { Provider } from 'react-redux';

type StoreProviderProps = {
    children: ReactNode;
}

export const StoreProvider = (props: StoreProviderProps) => {
    return <Provider store={store}>{props.children}</Provider>;
};