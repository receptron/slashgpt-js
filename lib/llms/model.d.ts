import { ChatData } from "../types.js";
import Manifest from "../manifest.js";
import { ClientOptions } from "openai";
import { LLMModelData } from "./model_resolution";
export declare class LlmModel {
    private engine;
    model_data: LLMModelData;
    constructor(manifest: Manifest, option?: ClientOptions);
    generate_response(messages: ChatData[], manifest: Manifest, verbose: boolean, callbackStraming?: (message: string) => void): Promise<{
        role: string;
        res: string | null;
        function_call: import("../function/function_call").default | null;
        usage: import("../types.js").LlmUsage | null;
    }>;
    get_api_key(): string | undefined;
}
export default LlmModel;
