import { ChatData, LlmUsage } from "../../types.js";
import Manifest from "../../manifest.js";
import FunctionCall from "../../function/function_call.js";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
export declare abstract class LLMEngineBase {
    abstract chat_completion(messages: ChatCompletionMessageParam[], manifest: Manifest, verbose: boolean, callbackStraming?: (message: string) => void): Promise<{
        role: string;
        res: string | null;
        function_call: FunctionCall | null;
        usage: LlmUsage | null;
    }>;
    conv(message: ChatData): ChatCompletionMessageParam;
}
