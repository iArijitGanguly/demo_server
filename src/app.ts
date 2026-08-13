import express from 'express';
import { userRouter } from './routes/user.route.js';
import { appErrorHandler } from './middlewares/error.middleware.js';
import { NotfoundError } from './utils/errors/app.error.js';

const app = express();

app.use(express.json());
app.use(express.text());

app.get('/health', (_req, res) => {
    res.send({
        status: 'OK'
    });
});

app.use('/api/users', userRouter);

app.use((req, _res, next) => {
    next(new NotfoundError(`Path not found: ${req.method} ${req.originalUrl}`));
});

app.use(appErrorHandler);

export { app };