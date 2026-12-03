import { type CreateRequestDetail, describeCreateRequest } from "./CreateRequestError";

class CreatePendingError extends Error {
  detail?: CreateRequestDetail;

  constructor(detail?: CreateRequestDetail) {
    super(
      detail
        ? `Create request did not finish (${describeCreateRequest(detail)})`
        : "Create request did not finish"
    );
    this.name = "CreatePendingError";
    this.detail = detail;
  }
}

export default CreatePendingError;
