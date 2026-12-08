import { useState } from 'react';

const PROMPT_OPTIONS = [
  {
    id: 'total',
    label: 'Only total & due date',
    prompt: 'get only the total amount and due date',
    response: `{
  "status": "ok",
  "data": {
    "total_amount": "$1,248.00",
    "due_date": "2026-12-28"
  },
  "confidence": 0.99
}`,
  },
  {
    id: 'items',
    label: 'Line items array',
    prompt: 'extract vendor name and line items as an array',
    response: `{
  "status": "ok",
  "data": {
    "vendor": "Northbridge Logistics LLC",
    "line_items": [
      { "item": "Freight Handling", "amount": 820.00 },
      { "item": "Fuel Surcharge", "amount": 330.00 }
    ]
  },
  "confidence": 0.98
}`,
  },
];

const LANGUAGES = [
  {
    id: 'js',
    label: 'JavaScript',
    filename: 'parse.mjs',
    runtime: 'Node 20+ / Browser Fetch',
    getCode: (prompt) => `import fs from "node:fs";

const form = new FormData();
form.append("file", await fs.openAsBlob("./invoice.pdf"));
form.append("prompt", "${prompt}");

const res = await fetch("https://api.structa.dev/v1/parse", {
  method: "POST",
  headers: {
    Authorization: \`Bearer \${process.env.STRUCTA_API_KEY}\`,
  },
  body: form,
});

const { data } = await res.json();
console.log(data);`,
  },
  {
    id: 'python',
    label: 'Python',
    filename: 'parse.py',
    runtime: 'Python 3.9+ · requests',
    getCode: (prompt) => `import os
import requests

with open("invoice.pdf", "rb") as f:
    res = requests.post(
        "https://api.structa.dev/v1/parse",
        headers={"Authorization": f"Bearer {os.environ['STRUCTA_API_KEY']}"},
        files={"file": f},
        data={"prompt": "${prompt}"},
        timeout=30,
    )

res.raise_for_status()
print(res.json()["data"])`,
  },
  {
    id: 'go',
    label: 'Go',
    filename: 'main.go',
    runtime: 'Go 1.21+ · net/http',
    getCode: (prompt) => `package main

import (
	"bytes"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
)

func main() {
	var body bytes.Buffer
	w := multipart.NewWriter(&body)

	f, _ := os.Open("invoice.pdf")
	defer f.Close()
	part, _ := w.CreateFormFile("file", "invoice.pdf")
	io.Copy(part, f)
	w.WriteField("prompt", "${prompt}")
	w.Close()

	req, _ := http.NewRequest("POST", "https://api.structa.dev/v1/parse", &body)
	req.Header.Set("Authorization", "Bearer "+os.Getenv("STRUCTA_API_KEY"))
	req.Header.Set("Content-Type", w.FormDataContentType())

	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()
	resBytes, _ := io.ReadAll(resp.Body)
	fmt.Println(string(resBytes))
}`,
  },
  {
    id: 'java',
    label: 'Java',
    filename: 'ParseDocument.java',
    runtime: 'Java 17+ · OkHttp',
    getCode: (prompt) => `import okhttp3.*;
import java.io.File;

public class ParseDocument {
  public static void main(String[] args) throws Exception {
    OkHttpClient client = new OkHttpClient();

    RequestBody body = new MultipartBody.Builder()
      .setType(MultipartBody.FORM)
      .addFormDataPart("file", "invoice.pdf",
        RequestBody.create(new File("invoice.pdf"), MediaType.parse("application/pdf")))
      .addFormDataPart("prompt", "${prompt}")
      .build();

    Request request = new Request.Builder()
      .url("https://api.structa.dev/v1/parse")
      .header("Authorization", "Bearer " + System.getenv("STRUCTA_API_KEY"))
      .post(body)
      .build();

    try (Response response = client.newCall(request).execute()) {
      System.out.println(response.body().string());
    }
  }
}`,
  },
  {
    id: 'c',
    label: 'C',
    filename: 'parse.c',
    runtime: 'C11 · libcurl',
    getCode: (prompt) => `#include <stdio.h>
#include <stdlib.h>
#include <curl/curl.h>

int main(void) {
  CURL *curl = curl_easy_init();
  if (!curl) return 1;

  struct curl_slist *headers = NULL;
  headers = curl_slist_append(headers, "Authorization: Bearer st_live_98a7f2c1");

  curl_mime *mime = curl_mime_init(curl);
  curl_mimepart *file_part = curl_mime_addpart(mime);
  curl_mime_name(file_part, "file");
  curl_mime_filedata(file_part, "invoice.pdf");

  curl_mimepart *prompt_part = curl_mime_addpart(mime);
  curl_mime_name(prompt_part, "prompt");
  curl_mime_data(prompt_part, "${prompt}", CURL_ZERO_TERMINATED);

  curl_easy_setopt(curl, CURLOPT_URL, "https://api.structa.dev/v1/parse");
  curl_easy_setopt(curl, CURLOPT_HTTPHEADER, headers);
  curl_easy_setopt(curl, CURLOPT_MIMEPOST, mime);

  CURLcode res = curl_easy_perform(curl);
  curl_mime_free(mime);
  curl_slist_free_all(headers);
  curl_easy_cleanup(curl);
  return (int)res;
}`,
  },
  {
    id: 'curl',
    label: 'cURL',
    filename: 'Terminal',
    runtime: 'POSIX shell',
    getCode: (prompt) => `curl -X POST https://api.structa.dev/v1/parse \\
  -H "Authorization: Bearer $STRUCTA_API_KEY" \\
  -F "file=@./invoice.pdf" \\
  -F 'prompt="${prompt}"'`,
  },
];

export function CodeIntegration() {
  const [langIdx, setLangIdx] = useState(0);
  const [promptIdx, setPromptIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeLang = LANGUAGES[langIdx];
  const activePrompt = PROMPT_OPTIONS[promptIdx];
  const codeText = activeLang.getCode(activePrompt.prompt);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
    } catch {
      // ignore clipboard errors in restricted frames
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section id="code" className="border-t border-zinc-900/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-wider text-[#2563EB]">
              Integrate in code
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl [text-wrap:balance]">
              Drop into any stack with zero SDK lock-in.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base leading-[1.65] text-[#52525B]">
            One standard multipart HTTP request works across JavaScript, Python, Go, Java, C, or
            any language that speaks HTTP.
          </p>
        </div>

        {/* Main Code + Response Card */}
        <div className="surface-card mt-12 overflow-hidden rounded-2xl">
          {/* Top Bar: Language Tabs + Prompt Switcher + Copy */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900/[0.08] bg-[#F8F8F7] px-4 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Programming language examples"
              className="flex flex-wrap items-center gap-1 rounded-full border border-zinc-900/[0.08] bg-[#F4F4F2] p-0.5"
            >
              {LANGUAGES.map((lang, idx) => {
                const active = langIdx === idx;
                return (
                  <button
                    key={lang.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLangIdx(idx)}
                    className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'bg-white text-[#18181B] shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {lang.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-lg border border-zinc-900/[0.08] bg-white p-0.5">
                {PROMPT_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPromptIdx(idx)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      promptIdx === idx
                        ? 'bg-[#2563EB] text-white'
                        : 'text-[#52525B] hover:text-[#18181B]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-900/[0.1] bg-white px-3 py-1.5 text-xs font-medium text-[#18181B] transition-colors hover:bg-zinc-50 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="#059669"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="#52525B" strokeWidth="1.3" />
                      <path
                        d="M10.5 5.5V4C10.5 3.17157 9.82843 2.5 9 2.5H4C3.17157 2.5 2.5 3.17157 2.5 4V9C2.5 9.82843 3.17157 10.5 4 10.5H5.5"
                        stroke="#52525B"
                        strokeWidth="1.3"
                      />
                    </svg>
                    <span>Copy code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code & Output Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-900/[0.08]">
            {/* Left 8 cols: Language Snippet */}
            <div className="lg:col-span-8 bg-white p-5 sm:p-7">
              <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-[#52525B]">
                <span>{activeLang.filename}</span>
                <span>{activeLang.runtime}</span>
              </div>
              <pre
                key={`${activeLang.id}-${activePrompt.id}`}
                className="panel-enter overflow-x-auto rounded-xl border border-zinc-900/[0.07] bg-[#F8F8F7] p-4 sm:p-5 font-mono text-[12px] leading-[1.68] text-[#18181B]"
              >
                <code>{codeText}</code>
              </pre>
            </div>

            {/* Right 4 cols: Expected JSON Response + Integration Notes */}
            <div className="lg:col-span-4 bg-[#FBFBFA] p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="mb-3 flex items-center justify-between text-[11px] font-mono">
                  <span className="font-medium text-emerald-700">200 OK · JSON Response</span>
                  <span className="text-[#52525B]">application/json</span>
                </div>
                <pre
                  key={`resp-${activePrompt.id}`}
                  className="panel-enter overflow-x-auto rounded-xl border border-zinc-900/[0.07] bg-white p-4 font-mono text-[11.5px] leading-[1.68] text-[#18181B] shadow-2xs"
                >
                  <code>{activePrompt.response}</code>
                </pre>
              </div>

              <div className="space-y-2.5 border-t border-zinc-900/[0.08] pt-4 text-xs text-[#52525B]">
                <div className="flex items-center justify-between">
                  <span>Endpoint</span>
                  <code className="font-mono text-[11px] text-[#18181B]">POST /v1/parse</code>
                </div>
                <div className="flex items-center justify-between">
                  <span>Auth header</span>
                  <code className="font-mono text-[11px] text-[#18181B]">Bearer &lt;api_key&gt;</code>
                </div>
                <div className="flex items-center justify-between">
                  <span>Max payload</span>
                  <span className="font-mono text-[11px] text-[#18181B]">100 MB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
