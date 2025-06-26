import React from 'react';
import routes from 'routes';
import {Routes} from 'react-router';
import Router from '../Router';
import Header from '../Header';

import './Layout.scss';

// оболочка для приложения
export default function Layout() {
    return (
        <div className='Layout'>
            <Header />
            <Router routes={routes} />
        </div>
    );
}
