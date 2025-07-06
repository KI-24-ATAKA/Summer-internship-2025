import {
    ROUTE_AUTH,
    ROUTE_NEWS,
    ROUTE_POST,
    ROUTE_PROFILE,
    ROUTE_SUBSCRIPTIONS,
    AUTH_PATH,
    NEWS_PATH,
    POST_PATH,
    PROFILE_PATH,
    ROUTE_INDEX,
    INDEX_PATH,
    SUBSCRIPTIONS_PATH,
} from 'constants/routes';
import {IRoute} from 'types/IRoute';
import AuthPage from './AuthPage';
import NewsPage from './NewsPage';
import PostPage from './PostPage';
import ProfilePage from './ProfilePage';
import SubscriptionsPage from './SubscriptionsPage';
import IndexPage from './IndexPage';
import IndexPage from './IndexPage';

const routes: IRoute[] = [
    {
        id: ROUTE_AUTH,
        path: AUTH_PATH,
        component: AuthPage,
    },
    {
        id: ROUTE_NEWS,
        path: NEWS_PATH,
        component: NewsPage,
    },
    {
        id: ROUTE_POST,
        path: POST_PATH,
        component: PostPage,
    },
    {
        id: ROUTE_PROFILE,
        path: PROFILE_PATH,
        component: ProfilePage,
    },
    {
        id: ROUTE_SUBSCRIPTIONS,
        path: SUBSCRIPTIONS_PATH,
        component: SubscriptionsPage,
    },
    {
        id: ROUTE_INDEX,
        path: INDEX_PATH,
        component: IndexPage,
    },
    {
        id: ROUTE_INDEX,
        path: INDEX_PATH,
        component: IndexPage,
    },
];

export default routes;
