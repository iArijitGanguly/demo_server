import express from 'express';
import { userRouter } from './routes/user.route.js';
import { appErrorHandler } from './middlewares/error.middleware.js';


const app = express();

app.use(express.json());
app.use(express.text());

app.get('/health', (_req, res) => {
    res.send({
        status: 'OK'
    });
});

app.use('/api/users', userRouter);
console.log("USER ROUTER REGISTERING...");

app.use((_req,res,)=>{
    res.status(404).json({
        status:404,
        message:"Path not found",
    });
});
app.use(appErrorHandler);

export { app };