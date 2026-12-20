import { BaseResponse } from "./dto";

export interface MeResponse {
  me: BaseResponse & {
    user: {
      id: number
      name: string
      email: string
      role: string
    }
  }
}
