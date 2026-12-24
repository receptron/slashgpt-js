import { LlmUsage } from "../../types.js";
import Manifest from "../../manifest.js";
import FunctionCall from "../../function/function_call.js";
import { LLMEngineBase } from "./base.js";
import { LlmModel } from "../model.js";
import OpenAI, { ClientOptions } from "openai";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
export declare class LLMEngineOpenAIGPT extends LLMEngineBase {
    openai: OpenAI;
    constructor(model: LlmModel, option?: ClientOptions);
    chat_completion(messages: ChatCompletionMessageParam[], manifest: Manifest, verbose: boolean, callbackStraming?: (message: string) => void): Promise<{
        role: "assistant";
        res: string | null;
        function_call: FunctionCall | null;
        usage: LlmUsage;
    }>;
}
