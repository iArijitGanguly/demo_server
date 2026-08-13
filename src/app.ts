import express, { Request, Response, NextFunction } from 'express';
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

// 404 Not Found Handler - catch all undefined routes
app.use((_req: Request, _res: Response, next: NextFunction) => {
    next(new NotfoundError('Route not found'));
});

app.use(appErrorHandler);

export { app };