import { apiURL } from "../constants/api.const";
import type { DefaultApiResponse } from "../types/response.type";

export async function doApiRequest<T>(
  apiKey: string,
  url: string,
  query?: Record<string, string | undefined>,
  init?: RequestInit & { method: "GET" | "POST" | "PUT" | "DELETE" },
): Promise<DefaultApiResponse<T>> {
  let requestUrl = apiURL;
  if (url.startsWith("/")) requestUrl += url;
  else requestUrl += `/${url}`;
  if (
    query &&
    Object.entries(query).filter((e) => e[1] !== undefined).length > 0
  )
    requestUrl += "?";
  requestUrl += Object.entries(query || {})
    .filter((e) => typeof e[1] === "string")
    .map((e) => e[0] + "=" + e[1]!.toString())
    .join("&");

  const response = await fetch(requestUrl, {
    ...init,
    headers: {
      ...init?.headers,
      Authorization: apiKey,
    },
  });

  let responseBody: unknown;
  try {
    responseBody = await response.json();
  } catch (error) {
    if (!response.ok) {
      throw new Error(
        `API request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
      );
    }
    throw error;
  }

  if (
    typeof responseBody === "object" &&
    responseBody !== null &&
    "errors" in responseBody
  ) {
    const errors = responseBody.errors;
    const messages = Array.isArray(errors)
      ? errors
          .map((error) => {
            if (
              typeof error === "object" &&
              error !== null &&
              "message" in error &&
              typeof error.message === "string"
            ) {
              return error.message;
            }
            return undefined;
          })
          .filter((message): message is string => message !== undefined)
      : [];

    throw new Error(
      messages.length > 0
        ? messages.join("; ")
        : "API returned an error response",
    );
  }

  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
    );
  }

  return responseBody as DefaultApiResponse<T>;
}
