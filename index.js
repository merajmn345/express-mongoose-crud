const express = require("express");
const app = express();
const mongoose = require("mongoose");

require("dotenv").config();

mongoose.connect(process.env.DB_URL).then(() => {
    console.log(`Database connected successfully ${process.env.DB_URL}`);

    app.listen(process.env.PORT || 3000, () => {
        console.log(`Server started on PORT ${process.env.PORT}`);
    });
});
