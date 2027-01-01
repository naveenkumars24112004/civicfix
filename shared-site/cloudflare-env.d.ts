declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    CIVICFIX_ADMIN_EMAIL?: string;
  }
}
