import { describeRoute } from "hono-openapi";
import type { Hono } from "hono";
import { ApiError } from "../middleware/error.js";

/**
 * Endpoint event (stub — belum terimplementasi).
 *
 * Semua endpoint di sini masih placeholder untuk Swagger UI.
 * Setiap handler mengembalikan `ApiError(501, ...)` sampai
 * diimplementasi di BE-3 dst.
 */
export function eventRoutes(app: Hono) {
  app.post(
    "/api/v1/events",
    describeRoute({
      summary: "Buat event",
      tags: ["Events"],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["title", "dates"],
              properties: {
                title: { type: "string", maxLength: 80 },
                description: { type: "string", maxLength: 300 },
                hideResponses: { type: "boolean", default: false },
                dates: {
                  type: "array",
                  items: { type: "string", format: "date" },
                },
              },
            },
          },
        },
      },
      responses: {
        "201": {
          description: "Event dibuat",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  slug: { type: "string" },
                  adminToken: { type: "string" },
                  event: {
                    type: "object",
                    properties: {
                      slug: { type: "string" },
                      title: { type: "string" },
                      status: { type: "string", enum: ["open", "closed", "finalized"] },
                    },
                  },
                },
              },
            },
          },
        },
        "400": {
          description: "Validasi gagal",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/ErrorResponse",
              },
            },
          },
        },
        "429": {
          description: "Rate limit tercapai",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
            },
          },
        },
      },
    }),
    (c) => {
      throw new ApiError(501, "INTERNAL_ERROR", "POST /events belum diimplementasi (TODO BE-3)");
    },
  );

  app.get(
    "/api/v1/events/:slug",
    describeRoute({
      summary: "Info event & tanggal kandidat",
      tags: ["Events"],
      parameters: [
        {
          name: "slug",
          in: "path",
          required: true,
          schema: { type: "string" },
        },
      ],
      responses: {
        "200": {
          description: "Info event",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  slug: { type: "string" },
                  title: { type: "string" },
                  description: { type: ["string", "null"] },
                  status: { type: "string", enum: ["open", "closed", "finalized"] },
                  finalDate: { type: ["string", "null"], format: "date" },
                  hideResponses: { type: "boolean" },
                  dates: { type: "array", items: { type: "string", format: "date" } },
                  participantCount: { type: "integer" },
                },
              },
            },
          },
        },
        "404": {
          description: "Event tidak ditemukan",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
            },
          },
        },
      },
    }),
    (c) => {
      throw new ApiError(501, "INTERNAL_ERROR", "GET /events/{slug} belum diimplementasi (TODO BE-4)");
    },
  );
}
