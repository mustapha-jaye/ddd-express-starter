import { Result } from "../../../../../shared/core/result"
import { UseCaseError } from "../../../../../shared/core/use-case-error"
import { logger } from "../../../../../shared/utils/logger"

export namespace LoginErrors {
    export class InvalidUsernameOrPassword extends Result<UseCaseError> {
        constructor() {
            super(false, { message: "Invalid username or password" })
            logger.error("[LoginErrors]: Invalid username or password")
        }
    }

    export class InvalidParameters extends Result<UseCaseError> {
        constructor(message: string) {
            super(false, { message })
            logger.error(`[LoginErrors]: ${this.getErrorValue().message}`)
        }
    }

    export class UserNotFound extends Result<UseCaseError> {
        constructor(email: string) {
            super(false, { message: `User with email ${email} not found` })
            logger.error(
                `[LoginErrors]: User with email ${email} not found`
            )
        }
    }

    export class UserNotActivated extends Result<UseCaseError> {
        constructor(email: string) {
            super(false, {
                message: `User with email ${email} not activated`,
            })
            logger.error(
                `[LoginErrors]: User with email ${email} not activated`
            )
        }
    }
}
