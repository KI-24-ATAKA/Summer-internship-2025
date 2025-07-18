import React from 'react';
import {IRoute} from 'types/IRoute';
import routes from 'routes';
import {Navigate, Route, Routes} from 'react-router-dom';
import {useAppSelector} from 'hooks/reduxHooks';
import {AUTH_PATH, NEWS_PATH, ROUTE_AUTH} from 'constants/routes';

import './Router.scss';

interface IRouterProps {
    routes: IRoute[],
}

export default function Router(props: IRouterProps) {
    const isAuth = useAppSelector((state) => state.auth.isAuth);
    return (
        <div className='Router'>
            <Routes>
                {routes.map((route) => (
                    <Route
                        key={route.id}
                        path={route.path}
                        element={route.isNeedAuth && !isAuth
                            ? <Navigate to={AUTH_PATH} />
                            : <route.component />}
                    />
                ))}
            </Routes>
        </div>
    );
}
