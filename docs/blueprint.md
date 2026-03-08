# **App Name**: Infinite Wiki-Alchemy

## Core Features:

- AI-powered Generative Content: Utilize the openrouter.ai api (openai compatible) SDK to stream real-time, descriptive text definitions for user-provided topics.
- Interactive Hypertext Exploration: Render every generated word as a clickable link. Clicking any word will instantly initiate a new content generation request using the clicked word as the new topic.
- AI-powered Dynamic ASCII Art: Generate unique ASCII art representations for the current topic to provide a distinctive visual anchor on the page.
- Topic Input and Navigation: Provide a search bar for users to input custom topics and a 'Random' button to jump to completely new, curated topics.
- Dynamic Content Display: Display generated text in a clean, readable format within a responsive layout that includes a maximum width for optimal readability.
- Streamlined User Experience: Implement loading skeletons during content generation to inform the user and handle errors gracefully when content generation fails.
- Openrouter.ai Embeddings: Integrate Openrouter.ai's qwen3-embedding-8b model to generate and store vector embeddings of all generated content in an optimized local database. A dedicated button will trigger the vectorization process for efficient indexing, enabling faster semantic search and retrieval of historical data.
- Thesaurus Mode: Enable a toggle to activate a 'thesaurus mode' where clicking a word uses an AI tool to generate and display similar terms and synonyms, enhancing lexical exploration.
- Art Mode: Activate an 'Art Mode' toggle to fetch and display an infinitely scrolling set of photos matching the current topic, with an optional NSFW filter, providing visual context.
- Click Mode Toggle: Provide a toggle button in the bottom toolbar to change the behavior of word clicks (e.g., generate new topic, open thesaurus, activate art mode).
- Dataset Upload: Allow users to upload custom JSON or CSV datasets, which will be incorporated into the main dataset for word references and content generation context.
- Depth Level Scaling: Implement a control for adjusting the 'depth level' of generated content, allowing users to scale the verbosity and complexity of definitions.
- Allegorical Musings Mode: Enable an 'Allegorical Musings Mode' toggle where an AI tool generates explanations of how a selected term has been symbolically represented, including summaries of the reasoning behind these representations.
- Image Analysis (Google SDK): Utilize the Google SDK for uploaded image analysis, generating text descriptions and insights from images, similar to Google's Wisk.
- Symbols, Glyphs, and Emblems Mode: Activate a mode that uses free image APIs and datasets to find symbols, glyphs, and related iconography, then employs an AI tool (Gemini or Openrouter.ai) to generate a related list of terms, tags, or images.
- Personal Library Mode: Introduce a 'Personal Library Mode' for users to save, organize, and revisit their favorite generated topics, art, and allegorical musings.
- Controlled Vocabulary Modes: Enable modes to filter or refine content generation based on specific controlled vocabularies such as topic, era, or artistic movement, ensuring thematic consistency and relevance.
- Etymology Mode: Activate a mode where an AI tool analyzes and displays the origin and historical development of selected words, tracing their linguistic evolution.
- Morphological Analysis Mode: Enable a mode where an AI tool breaks down selected words into their constituent morphemes (roots, prefixes, suffixes), explaining their meanings and grammatical functions.
- Secret Heka Mode: Activate a secret 'Heka Mode' where an AI tool identifies magical-themed words and data related to the selected term upon clicking, enriching the exploration with mystical contexts.

## Style Guidelines:

- Primary accent color: Thoughtful blue (#7CA9DB) for key information and interactive elements.
- Background color: Deep, desaturated blue-grey (#161A1C) to evoke a hermetic and contemplative atmosphere, focusing attention on text.
- Secondary accent color: Bright cyan (#BBE6F7) for interactive states, highlighting, and refreshing emphasis.
- Body and headline font: 'Inter' (sans-serif) for a clean, modern, and highly readable experience, fitting the textual focus.
- Utilize minimalist, line-based icons with a slightly symbolic aesthetic, aligning with the hermetic and text-focused design.
- Employ a focused, centered, column-based layout with generous negative space, designed for maximum readability and a clean aesthetic on all devices. Main content containers will have a max-width.
- Subtle and quick transition animations for content changes to maintain focus, with distinct loading skeletons for content generation phases.