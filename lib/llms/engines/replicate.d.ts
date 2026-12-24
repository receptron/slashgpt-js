import Manifest from "../../manifest.js";
import { LLMEngineBase } from "./base.js";
import { LlmModel } from "../model.js";
import Replicate from "replicate";
export declare class LLMEngineReplicate extends LLMEngineBase {
    replicate: Replicate;
    llm_models: LlmModel;
    constructor(model: LlmModel, __option?: any);
    chat_completion(messages: any[], manifest: Manifest, verbose: boolean, callbackStraming?: (message: string) => void): Promise<{
        role: string;
        res: string;
        function_call: null;
        usage: null;
    }>;
}
