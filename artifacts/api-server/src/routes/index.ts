import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import beritaRouter from "./berita";
import galeriRouter from "./galeri";
import jurusanRouter from "./jurusan";
import siswaPortalRouter from "./siswa-portal";
import adminRouter from "./admin";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(beritaRouter);
router.use(galeriRouter);
router.use(jurusanRouter);
router.use(siswaPortalRouter);
router.use(adminRouter);
router.use(statsRouter);

export default router;
