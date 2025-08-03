let { connec } = require('./connection/connection')
let express = require("express");
let routerr = require('./router/router');
let app = express();
let port = 3000;
app.use(express.urlencoded({ extended: false }));

connec('mongodb://127.0.0.1:27017/firstdbb')
    .then(() => console.log("data base connect"))
    .catch((err) => {
        console.log(err);
    });
app.use('/', routerr);


app.listen(port, () =>
    console.log("your server has been created at port 3000")
);