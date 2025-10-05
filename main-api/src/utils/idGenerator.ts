import {v4 as uuidv4} from "uuid"
import {ulid} from "ulid"

export const generateUUID = () => uuidv4()

export const generateShortId = () => ulid()
