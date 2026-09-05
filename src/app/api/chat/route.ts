import { retrieveContext, buildAugmentedPrompt, generateFallbackResponse } from "@/lib/ragEngine";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = body?.message?.trim();
    const history = body?.history || [];

    if (!message) {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // 1. Retrieve most relevant context chunks from knowledge base
    const chunks = retrieveContext(message, 3);
    const augmentedPrompt = buildAugmentedPrompt(message, chunks, history);

    const rawKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
    const apiKey = rawKey.replace(/^["'\s]+|["'\s]+$/g, "");

    if (apiKey) {
      try {
        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:streamGenerateContent?alt=sse&key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(6000), // 6s timeout to prevent hanging on network latency
            body: JSON.stringify({
              contents: [
                {
                  parts: [{ text: augmentedPrompt }],
                },
              ],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 900,
                topP: 0.95,
              },
            }),
          }
        );

        if (geminiRes.ok && geminiRes.body) {
          // Stream SSE deltas to client
          const reader = geminiRes.body.getReader();
          const decoder = new TextDecoder();
          const encoder = new TextEncoder();

          let buffer = "";

          const stream = new ReadableStream({
            async pull(controller) {
              try {
                const { done, value } = await reader.read();
                if (done) {
                  controller.enqueue(encoder.encode("data: [DONE]\n\n"));
                  controller.close();
                  return;
                }

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                // Keep incomplete line in buffer
                buffer = lines.pop() || "";

                for (const line of lines) {
                  const trimmed = line.trim();
                  if (trimmed.startsWith("data:")) {
                    const jsonStr = trimmed.slice(5).trim();
                    if (!jsonStr) continue;

                    try {
                      const data = JSON.parse(jsonStr);
                      const candidate = data?.candidates?.[0];
                      const text = candidate?.content?.parts?.[0]?.text;
                      const finishReason = candidate?.finishReason;

                      if (text) {
                        controller.enqueue(
                          encoder.encode(
                            `data: ${JSON.stringify({ text })}\n\n`
                          )
                        );
                      }

                      if (finishReason) {
                        controller.enqueue(
                          encoder.encode("data: [DONE]\n\n")
                        );
                        try {
                          await reader.cancel();
                        } catch {}
                        controller.close();
                        return;
                      }
                    } catch {
                      // Ignore non-JSON SSE lines
                    }
                  }
                }
              } catch (err) {
                controller.error(err);
              }
            },
          });

          return new Response(stream, {
            headers: {
              "Content-Type": "text/event-stream",
              "Cache-Control": "no-cache, no-transform",
              Connection: "keep-alive",
            },
          });
        }
      } catch (err) {
        console.warn("Gemini API connection error or timeout, falling back to local RAG:", err);
      }
    }

    // Fast fallback: local grounded response stream with fluid typewriter cadence
    const fallbackText = generateFallbackResponse(message, chunks);
    const encoder = new TextEncoder();

    const fallbackStream = new ReadableStream({
      async start(controller) {
        // Group into smooth multi-word phrases for fluid fast delivery (~1-2s total)
        const rawWords = fallbackText.split(/(\s+)/);
        const phraseChunks: string[] = [];
        let currentPhrase = "";

        for (let i = 0; i < rawWords.length; i++) {
          currentPhrase += rawWords[i];
          if (i % 6 === 5 || rawWords[i].includes("\n") || i === rawWords.length - 1) {
            phraseChunks.push(currentPhrase);
            currentPhrase = "";
          }
        }
        if (currentPhrase) phraseChunks.push(currentPhrase);

        for (const chunk of phraseChunks) {
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`)
          );
          await new Promise((resolve) => setTimeout(resolve, 18));
        }

        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(fallbackStream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Error in /api/chat:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error occurred" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
