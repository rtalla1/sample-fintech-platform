import { NextRequest } from "next/server";

const BASE = (process.env.NESSIE_BASE || "http://api.nessieisreal.com").replace(
  /\/$/,
  ""
);
const KEY = process.env.NESSIE_API_KEY!;

function targetUrl(req: NextRequest, path: string[]) {
  const pathname = "/" + path.join("/");
  const inUrl = new URL(req.url);
  inUrl.searchParams.delete("key");
  const qsNoKey = inUrl.searchParams.toString();
  const url = `${BASE}${pathname}${
    qsNoKey ? `?${qsNoKey}&key=` : `?key=`
  }${encodeURIComponent(KEY)}`;
  return url;
}

async function forward(
  req: NextRequest,
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string[]
) {
  const url = targetUrl(req, path);
  const init: RequestInit = {
    method,
    headers: { "content-type": "application/json" },
  };
  if (method !== "GET") init.body = await req.text();

  const res = await fetch(url, init);

  const body = await res.text();
  return new Response(body, {
    status: res.status,
    headers: {
      "content-type": res.headers.get("content-type") ?? "application/json",
    },
  });
}

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  return forward(req, "GET", path);
}
export async function POST(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  return forward(req, "POST", path);
}
export async function PUT(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  return forward(req, "PUT", path);
}
export async function DELETE(
  req: NextRequest,
  ctx: { params: Promise<{ path: string[] }> }
) {
  const { path } = await ctx.params;
  return forward(req, "DELETE", path);
}
