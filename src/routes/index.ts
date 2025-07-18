import {
    ROUTE_AUTH,
    ROUTE_NEWS,
    ROUTE_POST,
    ROUTE_PROFILE,
    ROUTE_SUBSRIPTIONS,
    AUTH_PATH,
    NEWS_PATH,
    POST_PATH,
    PROFILE_PATH,
    SUBSRIPTIONS_PATH,
    ROUTE_INDEX,
    INDEX_PATH,
} from 'constants/routes';
import {IRoute} from 'types/IRoute';
import AuthPage from './AuthPage';
import NewsPage from './NewsPage';
import PostPage from './PostPage';
import ProfilePage from './ProfilePage';
import SubscriptionsPage from './SubscriptionsPage';
import IndexPage from './IndexPage';

const routes: IRoute[] = [
    {
        id: ROUTE_AUTH,
        path: AUTH_PATH,
        component: AuthPage,
        isNeedAuth: false,
    },
    {
        id: ROUTE_NEWS,
        path: NEWS_PATH,
        component: NewsPage,
        isNeedAuth: true,
    },
    {
        id: ROUTE_POST,
        path: POST_PATH,
        component: PostPage,
        isNeedAuth: true,
    },
    {
        id: ROUTE_PROFILE,
        path: PROFILE_PATH,
        component: ProfilePage,
        isNeedAuth: true,
    },
    {
        id: ROUTE_SUBSRIPTIONS,
        path: SUBSRIPTIONS_PATH,
        component: SubscriptionsPage,
        isNeedAuth: true,
    },
    {
        id: ROUTE_INDEX,
        path: INDEX_PATH,
        component: IndexPage,
        isNeedAuth: true,
    },
];

export default routes;
