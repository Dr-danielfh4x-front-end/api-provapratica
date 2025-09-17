import app from './app.js';

const port = 3333;

app.listen(port, () => {
    console.log("servidor rodando na porta"+ port);
});

export default app;