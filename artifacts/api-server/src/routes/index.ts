import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import booksRouter from "./books";
import categoriesRouter from "./categories";
import membersRouter from "./members";
import loansRouter from "./loans";
import organizationRouter from "./organization";
import activitiesRouter from "./activities";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(booksRouter);
router.use(categoriesRouter);
router.use(membersRouter);
router.use(loansRouter);
router.use(organizationRouter);
router.use(activitiesRouter);
router.use(dashboardRouter);

export default router;
