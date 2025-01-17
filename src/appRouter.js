// src/AppRouter.js

import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Index from './components/Index';
import Detail from './components/Detail';

const AppRouter = () => {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Index} />
        <Route path="/detail/:id" component={Detail} />
      </Switch>
    </Router>
  );
};

export default AppRouter;
