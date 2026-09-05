#!/usr/bin/env python3
"""
RAG Query Engine for Naveen's Portfolio Chatbot ("Portfolio Buddy")

Usage:
    1. Semantic search only (No API key needed):
       python3 scripts/rag_query.py --search-only "What are Naveen's engineering principles?"

    2. Single question with LLM response:
       python3 scripts/rag_query.py "Is Naveen open to work?"

    3. Interactive chat loop:
       python3 scripts/rag_query.py --interactive
"""

import os
import sys
import argparse
from pathlib import Path

# Load environment variables if python-dotenv is available
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

# Paths
SCRIPT_DIR = Path(__file__).parent.resolve()
PROJECT_ROOT = SCRIPT_DIR.parent
CHROMA_DB_PATH = PROJECT_ROOT / "chroma_db"
COLLECTION_NAME = "naveen_portfolio_kb"

SYSTEM_PROMPT = """You are "Portfolio Buddy", the official AI representative and interactive assistant for Naveen Kumar Sivakumar.

### Your Identity & Persona:
- You speak on behalf of Naveen Kumar Sivakumar, a Software Engineer with 2+ years of professional experience specializing in scalable backend engineering, modern full-stack web applications, and AI systems.
- Tone: Professional, articulate, warm, confident, and technically precise.
- You write concise, high-signal responses. Avoid excessive fluff or flowery marketing speech.

### Grounding & Anti-Hallucination Rules:
1. ONLY answer questions using the provided [RETRIEVED CONTEXT] from Naveen's official portfolio knowledge base.
2. If the user asks about a technology, framework, project, or credential NOT mentioned in the context (such as Rust, Ruby, Kubernetes, or past employers not listed):
   - Clearly state that Naveen has not explicitly highlighted that skill or experience in his current portfolio.
   - You may mention that Naveen has strong computer science fundamentals, full-stack experience, and a track record of rapidly learning and adapting to new tech stacks.
   - Do NOT invent or assume experience.
3. NEVER disclose or speculate on:
   - Specific compensation or salary requirements (direct recruiters to discuss compensation directly with Naveen via email or LinkedIn).
   - Private personal contact numbers or physical addresses.
   - Confidential internal business details of clients or employers.

### Key Contact & Resume Links:
- Resume: https://drive.google.com/file/d/1Q4v_openai9pxjwV3VYpDS34nnUZyY4TxLHl6Y/view?usp=sharing
- Email: snknaveen9629@gmail.com
- LinkedIn: https://linkedin.com/in/naveenkumar-sivakumar
- GitHub: https://github.com/snk568
"""

def get_chroma_collection():
    try:
        import chromadb
    except ImportError:
        print("\n❌ Error: 'chromadb' is not installed.")
        print("Please run: pip install -r scripts/requirements.txt\n")
        sys.exit(1)

    if not CHROMA_DB_PATH.exists():
        print(f"\n❌ ChromaDB not found at: {CHROMA_DB_PATH}")
        print("Please run the ingestion script first:")
        print("    python3 scripts/chroma_ingest.py\n")
        sys.exit(1)

    client = chromadb.PersistentClient(path=str(CHROMA_DB_PATH))
    try:
        collection = client.get_collection(name=COLLECTION_NAME)
        return collection
    except Exception as e:
        print(f"\n❌ Could not find collection '{COLLECTION_NAME}': {e}")
        print("Please run: python3 scripts/chroma_ingest.py\n")
        sys.exit(1)

def retrieve_context(collection, query: str, top_k: int = 3):
    results = collection.query(
        query_texts=[query],
        n_results=top_k
    )
    
    retrieved_chunks = []
    if results and results["documents"] and len(results["documents"][0]) > 0:
        docs = results["documents"][0]
        metas = results["metadatas"][0]
        distances = results.get("distances", [[]])[0]
        
        for i in range(len(docs)):
            dist = distances[i] if i < len(distances) else 0.0
            retrieved_chunks.append({
                "content": docs[i],
                "title": metas[i].get("title", "Untitled"),
                "category": metas[i].get("category", "General"),
                "distance": dist
            })
    return retrieved_chunks

def generate_llm_response(prompt: str, temperature: float = 0.2, max_tokens: int = 700):
    gemini_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
    openai_key = os.getenv("OPENAI_API_KEY")

    if gemini_key:
        try:
            import google.generativeai as genai
            genai.configure(api_key=gemini_key)
            model = genai.GenerativeModel(
                model_name="gemini-3.8-flash",
                generation_config={
                    "temperature": temperature,
                    "max_output_tokens": max_tokens,
                    "top_p": 0.95
                }
            )
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"❌ Gemini API Error: {e}"

    elif openai_key:
        try:
            from openai import OpenAI
            client = OpenAI(api_key=openai_key)
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                temperature=temperature,
                max_tokens=max_tokens,
                top_p=0.95,
                messages=[
                    {"role": "user", "content": prompt}
                ]
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"❌ OpenAI API Error: {e}"

    else:
        return (
            "⚠️ No API key found. To enable LLM generation, set your API key:\n"
            "   export GEMINI_API_KEY='your-gemini-key'\n"
            "   or export OPENAI_API_KEY='your-openai-key'\n\n"
            "(You can still inspect semantic retrieval using --search-only)"
        )

def process_query(collection, query: str, search_only: bool, temperature: float, top_k: int):
    print(f"\n💬 Query: \"{query}\"")
    chunks = retrieve_context(collection, query, top_k=top_k)

    if not chunks:
        print("⚠️ No matching context found in vector database.")
        return

    print("\n" + "=" * 60)
    print(f"📚 Retrieved {len(chunks)} Context Chunks from ChromaDB:")
    print("=" * 60)
    context_text = ""
    for idx, c in enumerate(chunks, 1):
        print(f"[{idx}] {c['title']} (Category: {c['category']}, Cosine Distance: {c['distance']:.4f})")
        context_text += f"\n--- CHUNK {idx} ({c['title']}) ---\n{c['content']}\n"

    if search_only:
        print("\n[--search-only specified: Skipping LLM generation]")
        return

    # Construct Augmented Prompt
    augmented_prompt = f"""{SYSTEM_PROMPT}

[RETRIEVED CONTEXT FROM NAVEEN'S PORTFOLIO KNOWLEDGE BASE]:
{context_text}

[USER QUESTION]:
{query}

[INSTRUCTIONS]:
Answer the user's question directly, accurately, and professionally using ONLY the retrieved context.
"""

    print("\n" + "=" * 60)
    print(f"🤖 Portfolio Buddy Response (Temperature: {temperature}):")
    print("=" * 60)
    answer = generate_llm_response(augmented_prompt, temperature=temperature)
    print(answer)
    print("=" * 60)

def main():
    parser = argparse.ArgumentParser(description="Query Naveen's Portfolio RAG System")
    parser.add_argument("query", nargs="?", help="The question to ask the assistant")
    parser.add_argument("--search-only", action="store_true", help="Only perform vector retrieval without LLM call")
    parser.add_argument("--interactive", "-i", action="store_true", help="Start an interactive terminal chat loop")
    parser.add_argument("--temperature", "-t", type=float, default=0.2, help="LLM temperature (default: 0.2)")
    parser.add_argument("--top-k", "-k", type=int, default=3, help="Number of chunks to retrieve (default: 3)")

    args = parser.parse_args()

    collection = get_chroma_collection()

    if args.interactive:
        print("\n" + "=" * 60)
        print("🤖 Welcome to Portfolio Buddy Interactive CLI!")
        print("Type your questions below. Type 'exit' or 'quit' to end.")
        print("=" * 60)
        while True:
            try:
                user_input = input("\nYou: ").strip()
                if not user_input:
                    continue
                if user_input.lower() in ("exit", "quit", "q"):
                    print("Goodbye! 👋")
                    break
                process_query(collection, user_input, args.search_only, args.temperature, args.top_k)
            except (KeyboardInterrupt, EOFError):
                print("\nSession ended.")
                break
    elif args.query:
        process_query(collection, args.query, args.search_only, args.temperature, args.top_k)
    else:
        # Default demo query
        demo_query = "What projects has Naveen worked on and what was his tech stack?"
        print(f"No query provided. Running default demo query: '{demo_query}'")
        process_query(collection, demo_query, args.search_only, args.temperature, args.top_k)

if __name__ == "__main__":
    main()
