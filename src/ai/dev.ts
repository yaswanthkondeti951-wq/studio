import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-conversation-history.ts';
import '@/ai/flows/generate-response-from-prompt.ts';