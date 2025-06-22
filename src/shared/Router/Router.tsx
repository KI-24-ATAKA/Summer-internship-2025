import React from 'react';
import {IRoute} from 'types/IRoute';

import './Router.scss';

interface IRouterProps {
    routes: IRoute[],
}

export default function Router(props: IRouterProps) {
    return (
        <div className='Router'>
            {/* TODO: реализовать создание дерева роутов на основе массива routes, с использованием библиотеки react-router */}
            {/* {props.routes.map(route => {...})} */}
        </div>
    );
}
