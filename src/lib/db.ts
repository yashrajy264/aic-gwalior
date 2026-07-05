import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  setDoc,
  serverTimestamp
} from "firebase/firestore";
import { db } from "./firebase";
import { Event, Article, JoinRequest, Subscriber } from "./types";

// ═══════════════════════════════════════════════════════════
// EVENTS CRUD HELPERS
// ═══════════════════════════════════════════════════════════

export async function fetchEvents(): Promise<Event[]> {
  try {
    const q = query(collection(db, "events"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      // Seed initial default events if none exist
      await seedDefaultEvents();
      return fetchEvents(); // Recursive load after seeding
    }
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Event[];
  } catch (error) {
    console.error("Error fetching events:", error);
    return [];
  }
}

export async function saveEvent(eventData: Omit<Event, "id"> & { id?: string }): Promise<string> {
  const { id, ...data } = eventData;
  const cleanedData = {
    ...data,
    createdAt: data.createdAt || new Date().toISOString()
  };

  if (id) {
    const docRef = doc(db, "events", id);
    await updateDoc(docRef, cleanedData);
    return id;
  } else {
    const docRef = await addDoc(collection(db, "events"), cleanedData);
    return docRef.id;
  }
}

export async function deleteEvent(id: string): Promise<void> {
  await deleteDoc(doc(db, "events", id));
}

// ═══════════════════════════════════════════════════════════
// ARTICLES/LEARN CRUD HELPERS
// ═══════════════════════════════════════════════════════════

export async function fetchArticles(): Promise<Article[]> {
  try {
    const q = query(collection(db, "articles"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      // Seed default articles
      await seedDefaultArticles();
      return fetchArticles();
    }
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Article[];
  } catch (error) {
    console.error("Error fetching articles:", error);
    return [];
  }
}

export async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const q = query(collection(db, "articles"), where("slug", "==", slug));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    
    const docSnap = snapshot.docs[0];
    return {
      id: docSnap.id,
      ...docSnap.data()
    } as Article;
  } catch (error) {
    console.error(`Error fetching article by slug ${slug}:`, error);
    return null;
  }
}

export async function saveArticle(articleData: Omit<Article, "id"> & { id?: string }): Promise<string> {
  const { id, ...data } = articleData;
  const cleanedData = {
    ...data,
    createdAt: data.createdAt || new Date().toISOString()
  };

  if (id) {
    const docRef = doc(db, "articles", id);
    await updateDoc(docRef, cleanedData);
    return id;
  } else {
    const docRef = await addDoc(collection(db, "articles"), cleanedData);
    return docRef.id;
  }
}

export async function deleteArticle(id: string): Promise<void> {
  await deleteDoc(doc(db, "articles", id));
}

// ═══════════════════════════════════════════════════════════
// JOIN REQUESTS CRUD HELPERS
// ═══════════════════════════════════════════════════════════

export async function fetchJoinRequests(): Promise<JoinRequest[]> {
  try {
    const q = query(collection(db, "join_requests"), orderBy("submittedAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as JoinRequest[];
  } catch (error) {
    console.error("Error fetching join requests:", error);
    return [];
  }
}

export async function submitJoinRequest(req: Omit<JoinRequest, "id" | "status" | "submittedAt">): Promise<string> {
  const joinRequest: Omit<JoinRequest, "id"> = {
    ...req,
    status: "pending",
    submittedAt: new Date().toISOString()
  };
  const docRef = await addDoc(collection(db, "join_requests"), joinRequest);
  return docRef.id;
}

export async function updateJoinRequestStatus(id: string, status: JoinRequest["status"]): Promise<void> {
  const docRef = doc(db, "join_requests", id);
  await updateDoc(docRef, { status });
}

// ═══════════════════════════════════════════════════════════
// SUBSCRIBERS CRUD HELPERS
// ═══════════════════════════════════════════════════════════

export async function fetchSubscribers(): Promise<Subscriber[]> {
  try {
    const q = query(collection(db, "subscribers"), orderBy("subscribedAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Subscriber[];
  } catch (error) {
    console.error("Error fetching subscribers:", error);
    return [];
  }
}

export async function submitSubscriber(email: string): Promise<string> {
  const q = query(collection(db, "subscribers"), where("email", "==", email));
  const snapshot = await getDocs(q);
  if (!snapshot.empty) {
    return snapshot.docs[0].id;
  }
  
  const subscriber: Omit<Subscriber, "id"> = {
    email,
    subscribedAt: new Date().toISOString()
  };
  const docRef = await addDoc(collection(db, "subscribers"), subscriber);
  return docRef.id;
}

// ═══════════════════════════════════════════════════════════
// DATA SEEDING FUNCTIONS
// ═══════════════════════════════════════════════════════════

async function seedDefaultEvents(): Promise<void> {
  const defaults: Omit<Event, "id">[] = [
    {
      title: "Gwalior Chapter Launch: AI for the Human Layer",
      type: "Launch Event",
      date: "August 15, 2026",
      time: "4:00 PM – 7:00 PM",
      location: "Incubation Center, IT Park Gwalior",
      description: "An inaugural evening connecting Gwalior's developers, startup founders, and researchers to outline our regional AI strategy.",
      tags: ["Launch", "Community", "Networking"],
      status: "upcoming",
      createdAt: new Date("2026-07-01T10:00:00Z").toISOString()
    },
    {
      title: "Raga-Synth: AI and Generative Music Workshop",
      type: "Masterclass",
      date: "September 02, 2026",
      time: "2:00 PM – 5:00 PM",
      location: "Virtual / Tansen Academy Hall",
      description: "Exploring the mathematical models of classical ragas and coding custom audio GANs. Learn music structure translation into neural pathways.",
      tags: ["Workshop", "Generative Audio", "Raga-Synth"],
      status: "upcoming",
      createdAt: new Date("2026-07-02T10:00:00Z").toISOString()
    },
    {
      title: "LocalizeHack: Building AI Agents for Tier-2 Cities",
      type: "Hackathon",
      date: "October 10–12, 2026",
      time: "48-Hour Sprint",
      location: "Gwalior Technical Institute Campus",
      description: "A developer hackathon focused on creating AI agents that solve specific tier-2 and tier-3 logistical, agricultural, and educational challenges.",
      tags: ["Hackathon", "AI Agents", "Build"],
      status: "upcoming",
      createdAt: new Date("2026-07-03T10:00:00Z").toISOString()
    },
    {
      title: "Understanding Large Language Models (LLMs)",
      type: "Seminar",
      date: "June 20, 2026",
      time: "11:00 AM – 1:00 PM",
      location: "Virtual Session",
      description: "A foundational webinar mapping transformer architectures and basic parameter fine-tuning strategies for engineering students.",
      tags: ["Seminar", "LLMs", "Education"],
      status: "past",
      createdAt: new Date("2026-06-20T10:00:00Z").toISOString()
    }
  ];

  for (const item of defaults) {
    await addDoc(collection(db, "events"), item);
  }
}

async function seedDefaultArticles(): Promise<void> {
  const defaults: Omit<Article, "id">[] = [
    {
      slug: "raga-logic-and-generative-audio",
      category: "research",
      title: "Raga-Logic: How Classical Indian Music Maps to Neural Audio Synthesis",
      excerpt: "Exploring the mathematical structures of Hindustani ragas as pre-neural algorithmic pathways — and how we built a GAN that improvises in Bhairavi.",
      readTime: 12,
      date: "Jul 01, 2026",
      tags: ["Generative Audio", "GAN", "Music AI"],
      accent: "card-accent-orange",
      iconName: "Mic2",
      featured: true,
      content: `Gwalior is globally recognized as a UNESCO City of Music, home to Mian Tansen and the historic Gwalior Gharana. But underneath the ragas lies a deep mathematical framework of improvisation that mirrors neural networks.

## The Structure of a Raga

A raga is not just a scale; it is a framework for creation. It has strict rules for ascending (Arohana) and descending (Avarohana), dominant notes (Vadi and Samvadi), and microtonal inflections (Shrutis). Historically, these rule-based improvisations were memorized and generated on the fly. 

In our latest project, we mapped these constraints to Generative Adversarial Networks (GANs). By translating raga rules into reward functions, we trained an audio model to improvise microtonal violin and sitar lines that strictly adhere to Raga Bhairavi.

> "Improvisation is not random. It is search within a highly constrained mathematical space. Our goal is to program AI to understand this structure."

## Training the Model

Traditional MIDI models fail with Indian classical music because of the slide (Meend) between notes. To solve this, we moved away from note-based representations to direct waveform synthesis. Using PyTorch, we constructed a model that predicts microtonal pitches and continuous frequency transitions.

The results are stunning. The model improvises music that sounds organically human, honoring the Gwalior legacy while demonstrating the flexibility of neural audio models.`,
      createdAt: new Date("2026-07-01T12:00:00Z").toISOString()
    },
    {
      slug: "llm-fundamentals-for-students",
      category: "beginner",
      title: "How Large Language Models Actually Work",
      excerpt: "A plain-language guide to transformers, attention heads, and tokenization — no PhD required.",
      readTime: 8,
      date: "Jun 20, 2026",
      tags: ["LLMs", "Transformers", "Education"],
      accent: "card-accent-blue",
      iconName: "Brain",
      content: `If you have used ChatGPT, Gemini, or Claude, you have interacted with a Large Language Model (LLM). But what is actually happening under the hood?

## Tokens: The Language of Machines

LLMs do not read words like humans do. They break text down into smaller chunks called tokens. For example, the word "learning" might be split into "learn" and "ing". These tokens are then mapped to high-dimensional vectors (lists of numbers) that represent their meaning.

## The Attention Mechanism

The core breakthrough of modern AI is the Transformer architecture, specifically the self-attention mechanism. Attention allows the model to look at every word in a sentence and decide which other words are most relevant to it.

When generating the next word, the model calculates probability distributions over its entire vocabulary and selects the most likely candidate based on context. It is, essentially, a highly sophisticated pattern-matching machine.`,
      createdAt: new Date("2026-06-20T12:00:00Z").toISOString()
    },
    {
      slug: "ai-agents-tier2-cities",
      category: "intermediate",
      title: "Building AI Agents for Tier-2 Cities: Lessons from LocalizeHack",
      excerpt: "What we learned prototyping agriculture and logistics agents at our Gwalior hackathon — the constraints, the breakthroughs, and the stack.",
      readTime: 10,
      date: "Jun 15, 2026",
      tags: ["AI Agents", "Hackathon", "India"],
      accent: "card-accent-teal",
      iconName: "Code2",
      content: `While Silicon Valley builds agents for scheduling meetings and writing emails, builders in Gwalior are addressing different challenges: local logistics, crop disease tracking, and language barriers.

## Local Challenges, Local Code

During our recent 48-hour hackathon, developers built voice-activated AI assistants that speak in local dialects like Bundeli to help farmers check market rates for crops. 

Key challenges included latency, poor internet connection, and the lack of high-quality regional datasets. To overcome these, developers used quantized models that run efficiently on cheaper local servers, communicating via voice APIs to eliminate the need for complex mobile apps.`,
      createdAt: new Date("2026-06-15T12:00:00Z").toISOString()
    },
    {
      slug: "prompt-engineering-guide",
      category: "beginner",
      title: "Prompt Engineering: From Zero-Shot to Chain-of-Thought",
      excerpt: "Practical patterns for getting the most out of GPT-4, Gemini, and Claude — with examples from real Gwalior startup use-cases.",
      readTime: 7,
      date: "Jun 10, 2026",
      tags: ["Prompt Engineering", "Practical"],
      accent: "card-accent-blue",
      iconName: "Lightbulb",
      content: `Prompt engineering is the practice of structured query design for LLMs. By providing clear instructions, context, and structural examples, developers can significantly boost response quality and safety.

## Key Prompt Engineering Patterns

1. **System Directives**: Define specific persona settings.
2. **Few-Shot Examples**: Give the model examples of inputs and expected outputs.
3. **Chain of Thought (CoT)**: Force the model to solve a problem step-by-step before producing a final answer.`,
      createdAt: new Date("2026-06-10T12:00:00Z").toISOString()
    },
    {
      slug: "fine-tuning-indic-languages",
      category: "advanced",
      title: "Fine-Tuning Llama 3 on Hindi + Bundeli Dialect Data",
      excerpt: "Step-by-step walkthrough of LoRA fine-tuning on a mixed Hindi-Bundeli dataset scraped from regional educational forums.",
      readTime: 15,
      date: "Jun 05, 2026",
      tags: ["Fine-Tuning", "Indic NLP", "LoRA"],
      accent: "card-accent-orange",
      iconName: "Zap",
      content: `This article details the optimization of large open weights on specific regional dialects.

## Why Fine-Tune?

Standard LLMs are trained predominantly on global English data. When handling specific dialects like Bundeli, direct translation drops nuances. Localizing weights using Parameter Efficient Fine-Tuning (PEFT) like LoRA allows high quality language generations without massive compute costs.`,
      createdAt: new Date("2026-06-05T12:00:00Z").toISOString()
    },
    {
      slug: "ai-ethics-regional-bias",
      category: "research",
      title: "AI Bias in Tier-2 India: What the Data Actually Shows",
      excerpt: "A literature review of representation gaps in major LLMs when tested on regional Indian languages, dialects, and cultural contexts.",
      readTime: 14,
      date: "May 28, 2026",
      tags: ["AI Ethics", "Bias", "Research"],
      accent: "card-accent-teal",
      iconName: "Users",
      content: `An analysis of bias and representation gaps in modern commercial models when queried on regional topics.`,
      createdAt: new Date("2026-05-28T12:00:00Z").toISOString()
    },
    {
      slug: "mlops-for-solo-founders",
      category: "intermediate",
      title: "MLOps for Solo Founders: Ship a Model Without a Team",
      excerpt: "Deploying, monitoring, and iterating on ML models as a one-person startup — tools, patterns, and war stories.",
      readTime: 11,
      date: "May 20, 2026",
      tags: ["MLOps", "Startup", "Deployment"],
      accent: "card-accent-blue",
      iconName: "Code2",
      content: `A simple guide to solo model deployment pipelines and monitoring.`,
      createdAt: new Date("2026-05-20T12:00:00Z").toISOString()
    }
  ];

  for (const item of defaults) {
    await addDoc(collection(db, "articles"), item);
  }
}
