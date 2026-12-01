export type DataAccessErrorCode = "USER_LIST_FAILED" | "SERVICE_LIST_FAILED";

export class DataAccessError extends Error {
  constructor(
    public readonly code: DataAccessErrorCode,
    cause: unknown,
  ) {
    super("Não foi possível carregar os dados.", { cause });
    this.name = "DataAccessError";
  }
}
