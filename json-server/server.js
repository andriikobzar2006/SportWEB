const jsonServer = require('json-server');
const auth = require('json-server-auth');
const path = require('path');

const app = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

// Bind the router db to the app
app.db = router.db;

app.use(middlewares);
app.use(jsonServer.bodyParser);

// json-server-auth rules
// See routes.json for resource permissions.
app.use(auth);
app.use(router);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mock API with auth running on http://localhost:${PORT}`);
});
