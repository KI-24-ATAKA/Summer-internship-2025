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
} from 'constants/routes';
import {IRoute} from 'types/IRoute';
import AuthPage from './AuthPage/auth';
import NewsPage from './NewsPage/news';
import PostPage from './PostPage/post';
import ProfilePage from './ProfilePage/profile';
import SubscriptionsPage from './SubscriptionsPage/subscription';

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
        id: ROUTE_SUBSRIPTIONS,
        path: SUBSRIPTIONS_PATH,
        component: SubscriptionsPage,
    },
];

export default routes;
