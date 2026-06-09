const express = require('express')
const path = require("path");
const bookRoute = require("./routes/book.routes")
const authorRoute = require('./routes/author.routes')
const loanRoute = require('./routes/loan.routes')
const fineRoute = require('./routes/fine.routes')
const userRoute = require('./routes/user.routes')
const memberRoute = require('./routes/member.routes')
const cors = require('cors')
const app = express()


const db = require('./models')

app.use(cors());

app.use(express.json())
db.sequelize.authenticate().then(() => console.log("Conection Database")).catch(err => console.log(err))

app.use("/uploads",express.static(path.join(__dirname, "./uploads")));
app.use("/books", bookRoute);
app.use('/authors', authorRoute)
app.use('/loans', loanRoute)
app.use('/fines', fineRoute)
app.use('/users', userRoute)
app.use('/members', memberRoute)


const port = 3000
app.listen(port, () => {
    console.log('App running on port', port)
})