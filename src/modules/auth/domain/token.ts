import jwt from "jsonwebtoken"
import { logger } from "../../../shared/utils/logger"
import { ValueObject } from "../../../shared/domain/value-object"
import { Result } from "../../../shared/core/result"

interface Props {
    value: string
    expiresAt: number
}

export class Token extends ValueObject<Props> {
    private constructor(props: Props) {
        super(props)
    }

    get value(): string {
        return this.props.value
    }

    get expiresAt(): number {
        return this.props.expiresAt
    }

    public verify(secret: jwt.Secret): boolean {
        try {
            jwt.verify(this.value, secret)
            return true
        } catch {
            return false
        }
    }

    public isExpired(): boolean {
        if (!this.expiresAt) return false
        return Date.now() >= this.expiresAt * 1000
    }

    public static create(
        payload: object,
        secret: jwt.Secret,
        expiresIn?: string | number
    ): Result<Token> {
        const token = jwt.sign(payload, secret, { expiresIn })
        const decoded = jwt.decode(token) as { exp?: number }

        return Result.ok<Token>(
            new Token({ value: token, expiresAt: decoded.exp ?? 0 })
        )
    }

    public static createFromExisting(
        token: string,
        secret: jwt.Secret
    ): Result<Token | undefined> {
        try {
            const decoded = jwt.verify(token, secret) as { exp?: number }
            return Result.ok<Token>(
                new Token({ value: token, expiresAt: decoded.exp ?? 0 })
            )
        } catch (error: any) {
            logger.error(error.message)

            return Result.ok(undefined)
        }
    }
}
