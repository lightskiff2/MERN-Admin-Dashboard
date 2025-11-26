import React from 'react';
import { Route, Switch, Router } from 'react-router-dom';
import Dashboard from './components/dashboard/Dashboard';
import UserListPage from './components/dashboard/UserListPage';
import SingleUser from './components/dashboard/SingleUser/SingleUser';
import LoginForm from './components/auth/Login';
import checkAdminAuth from './helpers/AdminAuth';
import AddNewUser from './components/dashboard/AddNewUser';
import MissingPage from './components/Error/404';
import Home from './components/Home';
import FeedbackListPage from './components/dashboard/FeedbackListPage';
import AddNewFeedback from './components/dashboard/AddNewFeedback';
import SingleFeedback from './components/dashboard/SingleFeedback/SingleFeedback';


export const PrivateAdminRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) =>
      checkAdminAuth() ? (
        <Component {...props} />
      ) : (
        // <Redirect to={{ pathname: '/login' }} />
        window.location.replace('/user/login')
      )
    }
  />
);

const BaseRoute = () => (
  <Switch>
    <Route exact path="/" component={Home} />
    <PrivateAdminRoute exact path="/dashboard" component={Dashboard} />
    <PrivateAdminRoute exact path="/dashboard/users" component={UserListPage} />
    <PrivateAdminRoute exact path="/dashboard/add-new-user" component={AddNewUser} />

    <PrivateAdminRoute
      exact
      path="/dashboard/user/:id"
      component={SingleUser}
    />
    <PrivateAdminRoute exact path="/dashboard/feedbacks" component={FeedbackListPage} />
    <PrivateAdminRoute exact path="/dashboard/add-new-feedback" component={AddNewFeedback} />
    <PrivateAdminRoute exact path="/dashboard/feedback/:id" component={SingleFeedback} />
    <Route exact path="/user/login" component={LoginForm} />
    <Route component={MissingPage} />
  </Switch>
);

export default BaseRoute;
