const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Welcome to CI/CD Shopping App');
});

app.listen(PORT, () => console.log(`Running on ${PORT}`));