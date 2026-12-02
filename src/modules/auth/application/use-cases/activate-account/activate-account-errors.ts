import { Result } from "../../../../../shared/core/result"
import { UseCaseError } from "../../../../../shared/core/use-case-error"
import { logger } from "../../../../../shared/utils/logger"

export namespace ActivateAccountErrors {
    export class UserAlreadyActivated extends Result<UseCaseError> {
        constructor(email: string) {
            super(false, { message: `User already activated` })
            logger.error(
                `[ActivateAccountErrors]: user with email ${email} already activated`
            )
        }
    }

    export class TokenExpired extends Result<UseCaseError> {
        constructor() {
            super(false, { message: `Token expired` })
            logger.error(`[ActivateAccountErrors]: token expired`)
        }
    }

    export class InvalidToken extends Result<UseCaseError> {
        constructor() {
            super(false, { message: `Invalid token` })
            logger.error(`[ActivateAccountErrors]: invalid token`)
        }
    }
}
