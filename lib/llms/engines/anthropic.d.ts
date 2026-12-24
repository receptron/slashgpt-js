import { ChatData, LlmUsage } from "../../types.js";
import Manifest from "../../manifest.js";
import FunctionCall from "../../function/function_call.js";
import { LLMEngineBase } from "./base.js";
import { LlmModel } from "../model.js";
import Anthropic, { ClientOptions } from "@anthropic-ai/sdk";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
export declare class LLMEngineAnthropic extends LLMEngineBase {
    anthropic: Anthropic;
    constructor(model: LlmModel, option?: ClientOptions);
    chat_completion(messages: ChatCompletionMessageParam[], manifest: Manifest, verbose: boolean, callbackStraming?: (message: string) => void): Promise<{
        role: any;
        res: any;
        function_call: FunctionCall;
        usage: null;
    } | {
        role: any;
        res: any;
        function_call: null;
        usage: LlmUsage;
    }>;
    conv(message: ChatData): ChatCompletionMessageParam;
}
