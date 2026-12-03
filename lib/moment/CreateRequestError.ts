export type CreateRequestDetail = {
  endpoint: string;
  status?: number;
  reason?: string;
  responseBody?: string;
};

export const describeCreateRequest = ({ endpoint, status, reason }: CreateRequestDetail) =>
  [endpoint, status ? `status ${status}` : undefined, reason].filter(Boolean).join(", ");

class CreateRequestError extends Error {
  detail: CreateRequestDetail;

  constructor(message: string, detail: CreateRequestDetail) {
    super(`${message} (${describeCreateRequest(detail)})`);
    this.name = "CreateRequestError";
    this.detail = detail;
  }
}

export default CreateRequestError;
