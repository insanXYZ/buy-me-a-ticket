import { BaseResponse } from "./dto";

export interface User {
  id: number
  name: string
  email: string
  role: string
}

export interface MeResponse {
  me: BaseResponse & {
    user: User
  }
}
