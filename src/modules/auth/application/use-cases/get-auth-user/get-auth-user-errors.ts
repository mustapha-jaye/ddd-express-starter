import { Result } from "../../../../../shared/core/result"
import { UseCaseError } from "../../../../../shared/core/use-case-error"
import { logger } from "../../../../../shared/utils/logger"

export namespace GetAuthUserErrors {
    export class UserNotFound extends Result<UseCaseError> {
        constructor() {
            super(false, { message: `User not found.` })
            logger.error(`User not found`)
        }
    }

    export class TokenExpired extends Result<UseCaseError> {
        constructor() {
            super(false, { message: `Token expired` })
            logger.error(`[GetAuthUserErrors]: token expired`)
        }
    }

    export class InvalidToken extends Result<UseCaseError> {
        constructor() {
            super(false, { message: `Invalid token` })
            logger.error(`[GetAuthUserErrors]: invalid token`)
        }
    }
}
