#!/usr/bin/env python3
"""
ChromaDB Knowledge Base Ingestion Script for Naveen's Portfolio RAG

Usage:
    python3 scripts/chroma_ingest.py

Description:
    Reads pre-chunked portfolio knowledge base from `docs/rag-knowledge-base.json`,
    initializes a persistent local ChromaDB instance at `./chroma_db`, and upserts
    all chunks with rich metadata and cosine distance indexing.
"""

import os
import sys
import json
from pathlib import Path

try:
    import chromadb
    from chromadb.config import Settings
except ImportError:
    print("\n❌ Error: 'chromadb' is not installed.")
    print("Please install dependencies first:")
    print("    pip install -r scripts/requirements.txt\n")
    sys.exit(1)

# Paths
SCRIPT_DIR = Path(__file__).parent.resolve()
PROJECT_ROOT = SCRIPT_DIR.parent
JSON_DOC_PATH = PROJECT_ROOT / "docs" / "rag-knowledge-base.json"
CHROMA_DB_PATH = PROJECT_ROOT / "chroma_db"
COLLECTION_NAME = "naveen_portfolio_kb"

def main():
    print("=" * 60)
    print("🚀 ChromaDB Knowledge Base Ingestion — Naveen's Portfolio")
    print("=" * 60)

    # 1. Verify JSON file exists
    if not JSON_DOC_PATH.exists():
        print(f"❌ Error: Knowledge base JSON not found at: {JSON_DOC_PATH}")
        sys.exit(1)

    print(f"📖 Loading documents from: {JSON_DOC_PATH}")
    with open(JSON_DOC_PATH, "r", encoding="utf-8") as f:
        chunks = json.load(f)

    print(f"✅ Found {len(chunks)} knowledge chunks to ingest.")

    # 2. Initialize Persistent ChromaDB Client
    print(f"💾 Initializing Persistent ChromaDB at: {CHROMA_DB_PATH}")
    CHROMA_DB_PATH.mkdir(parents=True, exist_ok=True)
    
    client = chromadb.PersistentClient(path=str(CHROMA_DB_PATH))

    # 3. Clean and recreate collection with Cosine Space
    try:
        client.delete_collection(COLLECTION_NAME)
        print(f"🧹 Cleaned previous collection '{COLLECTION_NAME}'")
    except Exception:
        pass

    collection = client.create_collection(
        name=COLLECTION_NAME,
        metadata={"hnsw:space": "cosine"}
    )
    print(f"📦 Collection: '{COLLECTION_NAME}' (Distance Metric: Cosine)")

    # 4. Prepare batch data
    ids = []
    documents = []
    metadatas = []

    for chunk in chunks:
        ids.append(chunk["id"])
        
        title = chunk.get("title", "")
        tags_str = ", ".join(chunk.get("tags", []))
        samples_str = "; ".join(chunk.get("sample_queries", []))
        
        # Enrich embedded document text with title, tags, and sample questions for high semantic recall
        enriched_doc = f"{title}\nKeywords: {tags_str}\nRelevant Questions: {samples_str}\n\nContent:\n{chunk['content']}"
        documents.append(enriched_doc)
        
        # ChromaDB metadata values must be primitive types (str, int, float, bool)
        metadata = {
            "title": title,
            "category": chunk.get("category", "general"),
            "tags": tags_str,
            "sample_queries": samples_str,
            "raw_content": chunk["content"]
        }
        metadatas.append(metadata)

    # 5. Upsert into ChromaDB
    print(f"⚡ Ingesting {len(ids)} chunks into ChromaDB (calculating embeddings)...")
    collection.upsert(
        ids=ids,
        documents=documents,
        metadatas=metadatas
    )

    # 6. Verify total items in collection
    total_count = collection.count()
    print(f"🎉 Success! Ingestion complete. Total items in '{COLLECTION_NAME}': {total_count}")

    # 7. Quick Smoke Test
    print("\n🔍 Running quick verification test...")
    test_query = "What did Naveen build in Career Services?"
    results = collection.query(
        query_texts=[test_query],
        n_results=2
    )

    print(f"Query: '{test_query}'")
    if results and results["documents"] and len(results["documents"][0]) > 0:
        top_match_title = results["metadatas"][0][0].get("title", "Unknown")
        distance = results["distances"][0][0] if "distances" in results else "N/A"
        print(f"Top Match: {top_match_title}")
        print(f"Cosine Distance: {distance:.4f} (Closer to 0.0 is more similar)")
        print("\n✅ Verification passed! Your ChromaDB vector database is ready.")
    else:
        print("⚠️ Warning: Test query returned no results.")

    print("=" * 60)
    print("Next step: Run `python3 scripts/rag_query.py` to chat with the assistant!")
    print("=" * 60)

if __name__ == "__main__":
    main()
