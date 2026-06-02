// models/api-response.model.ts
import { Temporal } from "@js-temporal/polyfill";

export type ApiResponse<T> =
  | { status: "loading" }
  | { status: "success"; data: T; fetchedAt: Temporal.Instant }
  | { status: "error"; message: string; statusCode: number };

export function renderResponse<T>(
  response: ApiResponse<T>, 
  formatter: (data: T) => string
): string {
  switch (response.status) {
    case "loading":
      return "Loading...";
    case "success":
      // ፎርማተር የተባለውን ፈንክሽን በዳታው ጠርተን ውጤቱን እንመልሳለን
      return formatter(response.data);
    case "error":
      return `[Error ${response.statusCode}]: ${response.message}`;
  }
}
