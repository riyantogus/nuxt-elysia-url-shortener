import Elysia, { redirect, t } from "elysia";
import { ShortUrl } from "../models/shortUrl.model";
import { isValidateUrl } from "../utils/urlValidation";

export const urlShortenRoutes = new Elysia()
  .get(
    "/:shortCode",
    async ({ params: { shortCode }, redirect }) => {
      const record = await ShortUrl.findOne({ shortCode });

      if (!record) {
        return {
          success: false,
          message: "Short URL not found.",
        };
      }

      return redirect(record.originalUrl);
    },
    {
      params: t.Object({
        shortCode: t.String({
          minLength: 3,
        }),
      }),
    },
  )
  .post(
    "/",
    async ({ body, request, set }) => {
      const { url: originalUrl } = body;

      if (!isValidateUrl(originalUrl)) {
        set.status = 400;
        return {
          success: false,
          message: "Invalid URL format.",
        };
      }

      const shortCode = Bun.randomUUIDv7("base64url").slice(0, 8);

      await ShortUrl.create({
        shortCode: shortCode,
        originalUrl: originalUrl,
      });

      const protocol = request.headers.get("x-forwarded-proto") ?? "http";
      const host = request.headers.get("host") ?? "localhost:3000";
      const shortUrl = `${protocol}://${host}/${shortCode}`;

      const data = {
        shortUrl: shortUrl,
        originalUrl: originalUrl,
      };

      return { success: true, data };
    },
    {
      body: t.Object({
        url: t.String({ minLength: 3 }),
      }),
    },
  );
