import { Router } from 'express';
import { StatisticsRoutes } from '../statistics/routes.module';
import { AuthRoutes } from '../auth/routes.module';




export class AppRoutes {


  static get routes(): Router {

    const router = Router();

    // Definir las rutas
    // router.use('/api/todos', /*TodoRoutes.routes */ );

    router.get('/health', (req, res) => {
      res.status(200).json({ status: 'ok' });
    });

    router.use('/statistics', StatisticsRoutes.routes);
    router.use('/auth', AuthRoutes.routes);

    return router;
  }


}

