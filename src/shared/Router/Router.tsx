import React from 'react';
import {IRoute} from 'types/IRoute';
import './Router.scss';
import routes from 'routes';
// eslint-disable-next-line import/no-extraneous-dependencies
import {Route, Routes} from 'react-router';

interface IRouterProps {
    routes: IRoute[],
}

export default function Router(props: IRouterProps) {
    return (
        <div className='Router'>
            <Routes>
                {routes.map((route) => (
                    <Route
                        key={route.id}
                        path={route.path}
                        element={<route.component />}
                    />
                ))}
            </Routes>
        </div>
    );
}
