import * as express from "express"
import { logger } from "../../utils/logger"

export abstract class BaseMiddleware {
    protected abstract executeImpl(
        req: express.Request,
        res: express.Response,
        next: express.NextFunction
    ): Promise<void | any>

    public async execute(
        req: express.Request,
        res: express.Response,
        next: express.NextFunction
    ): Promise<void> {
        try {
            await this.executeImpl(req, res, next)
        } catch (err) {
            logger.error(`[BaseMiddleware]: Uncaught middleware error`)
            logger.error(err)
            this.unauthorized(res)
        }
    }

    public unauthorized(res: express.Response) {
        return res.status(401).json({ message: "Unauthenticated" })
    }

    public expiredToken(res: express.Response) {
        return res
            .status(401)
            .json({ message: "Access token expired. Please login again." })
    }
}
