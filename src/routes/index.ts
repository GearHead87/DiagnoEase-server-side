import { Router } from "express";
import { adminRouter } from "./admin.routes";
import { appointmentRouter } from "./appointment.routes";
import { authRouter } from "./auth.routes";
import { bannerRouter } from "./banner.routes";
import { locationRouter } from "./location.routes";
import { paymentRouter } from "./payment.routes";
import { recommendationRouter } from "./recommendation.routes";
import { testRouter } from "./test.routes";
import { userRouter } from "./user.routes";

export const apiRouter = Router();

apiRouter.use(authRouter);
apiRouter.use(locationRouter);
apiRouter.use(paymentRouter);
apiRouter.use(userRouter);
apiRouter.use(testRouter);
apiRouter.use(appointmentRouter);
apiRouter.use(bannerRouter);
apiRouter.use(adminRouter);
apiRouter.use(recommendationRouter);
