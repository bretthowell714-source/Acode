import {CommonConverter} from "../type-converters/common-converters";
// import * as ts from "../services/typescript/lib/typescriptServices";
import * as lsp from "vscode-languageserver-protocol";
import {TextDocument} from "vscode-languageserver-textdocument";
import {TextDocumentIdentifier, TextDocumentItem} from "vscode-languageserver-protocol";
import {MarkDownConverter} from "./converters";
import type {ReconnectingWebSocket} from "../../utils.d.ts";

export interface LanguageService {
    documents: { [sessionID: string]: TextDocument };
    $service;
    mode: string;
    globalOptions;
    serviceData: LanguageClientConfig | ServiceConfig;
    serviceCapabilities: lsp.ServerCapabilities;

    format(document: lsp.TextDocumentIdentifier, range: lsp.Range, options: lsp.FormattingOptions): Promise<lsp.TextEdit[]>;

    doHover(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Hover | null>;

    doValidation(document: lsp.TextDocumentIdentifier): Promise<lsp.Diagnostic[]>;

    doComplete(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.CompletionItem[] | lsp.CompletionList | null>;

    doResolve(item: lsp.CompletionItem): Promise<lsp.CompletionItem | null>;

    setValue(identifier: lsp.VersionedTextDocumentIdentifier, value: string);

    applyDeltas(identifier: lsp.VersionedTextDocumentIdentifier, deltas: lsp.TextDocumentContentChangeEvent[]);

    addDocument(document: TextDocumentItem);

    setOptions(sessionID: string, options: ServiceOptions, merge?: boolean); //TODO:

    setGlobalOptions(options: ServiceOptions); //TODO:

    getDocument(uri: string): TextDocument;

    removeDocument(document: TextDocumentIdentifier);

    getDocumentValue(uri: string): string | undefined;

    provideSignatureHelp(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.SignatureHelp | null>

    findDocumentHighlights(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.DocumentHighlight[]>

    // Navigation capabilities
    findDefinition(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null>

    findTypeDefinition(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null>

    findImplementation(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null>

    findDeclaration(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null>

    findReferences(document: lsp.TextDocumentIdentifier, position: lsp.Position, context: lsp.ReferenceContext): Promise<lsp.Location[] | null>

    // Code manipulation capabilities
    doRename(document: lsp.TextDocumentIdentifier, position: lsp.Position, newName: string): Promise<lsp.WorkspaceEdit | null>

    prepareRename(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Range | { range: lsp.Range; placeholder: string } | null>

    getCodeActions(document: lsp.TextDocumentIdentifier, range: lsp.Range, context: lsp.CodeActionContext): Promise<(lsp.Command | lsp.CodeAction)[] | null>

    resolveCodeAction(codeAction: lsp.CodeAction): Promise<lsp.CodeAction>

    // Document structure capabilities
    getDocumentSymbols(document: lsp.TextDocumentIdentifier): Promise<lsp.SymbolInformation[] | lsp.DocumentSymbol[] | null>

    getWorkspaceSymbols(query: string): Promise<lsp.SymbolInformation[] | lsp.WorkspaceSymbol[] | null>

    getFoldingRanges(document: lsp.TextDocumentIdentifier): Promise<lsp.FoldingRange[] | null>

    getSelectionRanges(document: lsp.TextDocumentIdentifier, positions: lsp.Position[]): Promise<lsp.SelectionRange[] | null>

    getDocumentLinks(document: lsp.TextDocumentIdentifier): Promise<lsp.DocumentLink[] | null>

    resolveDocumentLink(link: lsp.DocumentLink): Promise<lsp.DocumentLink>

    // Visual capabilities
    getCodeLenses(document: lsp.TextDocumentIdentifier): Promise<lsp.CodeLens[] | null>

    resolveCodeLens(codeLens: lsp.CodeLens): Promise<lsp.CodeLens>

    getDocumentColors(document: lsp.TextDocumentIdentifier): Promise<lsp.ColorInformation[] | null>

    getColorPresentations(document: lsp.TextDocumentIdentifier, color: lsp.Color, range: lsp.Range): Promise<lsp.ColorPresentation[] | null>

    // Semantic tokens (advanced syntax highlighting)
    getSemanticTokens(document: lsp.TextDocumentIdentifier): Promise<lsp.SemanticTokens | null>

    getSemanticTokensRange(document: lsp.TextDocumentIdentifier, range: lsp.Range): Promise<lsp.SemanticTokens | null>

    getSemanticTokensDelta(document: lsp.TextDocumentIdentifier, previousResultId: string): Promise<lsp.SemanticTokens | lsp.SemanticTokensDelta | null>

    // Inline capabilities
    getInlayHints(document: lsp.TextDocumentIdentifier, range: lsp.Range): Promise<lsp.InlayHint[] | null>

    resolveInlayHint(inlayHint: lsp.InlayHint): Promise<lsp.InlayHint>

    dispose(): void;
}

interface TooltipContent {
    type: CommonConverter.TooltipType,
    text: string
}

export interface Tooltip {
    content: TooltipContent,
    range?: AceRangeData
}

export interface TextChange {
    range: AceRangeData;
    newText: string;
}

export interface CompletionService {
    completions: lsp.CompletionItem[] | lsp.CompletionList | null,
    service: string
}

export interface ServiceOptions {
    [name: string]: any
}

interface ServiceOptionsWithErrorCodes {
    errorCodesToIgnore?: string[],
    errorCodesToTreatAsWarning?: string[]
    errorCodesToTreatAsInfo?: string[]
}

interface ServiceOptionsWithErrorMessages {
    errorMessagesToIgnore?: RegExp[],
    errorMessagesToTreatAsWarning?: RegExp[]
    errorMessagesToTreatAsInfo?: RegExp[]
}

export interface JsonServiceOptions extends ServiceOptionsWithErrorMessages{
    schemas?: {
        uri: string,
        fileMatch?: string[],
        schema?: string,
    }[],
    schemaUri?: string,
    allowComments?: boolean,
    trailingCommas?: boolean
}

export interface YamlServiceOptions extends ServiceOptionsWithErrorMessages{
    schemas?: {
        uri: string,
        fileMatch?: string[],
        schema?: string,
    }[],
    schemaUri?: string
}

interface ExtraLib {
    content: string;
    version: number;
}

export interface TsServiceOptions extends ServiceOptionsWithErrorCodes{
    compilerOptions?: any,
    extraLibs?: {
        [path: string]: ExtraLib;
    },
    formatOptions?: any
}

export interface HtmlServiceOptions extends ServiceOptionsWithErrorMessages {
    validationOptions?: { [option: string]: boolean },
    formatOptions?: {}
}

export interface XmlServiceOptions extends ServiceOptionsWithErrorMessages {
    schemas?: {
        uri: string,
        fileMatch?: string[],
        schema?: string,
    }[],
    schemaUri?: string
}

export interface PhpServiceOptions extends ServiceOptionsWithErrorMessages {
    inline?: boolean
}

export interface LuaServiceOptions extends ServiceOptionsWithErrorMessages  {
}

export interface JavascriptServiceOptions extends ServiceOptionsWithErrorMessages{
    env?: { [name: string]: boolean } | undefined;
    extends?: string | string[] | undefined;
    globals?: { [name: string]: boolean | "off" | "readonly" | "readable" | "writable" | "writeable" } | undefined;
    noInlineConfig?: boolean | undefined;
    overrides?: Array<any> | undefined;
    parser?: string | undefined;
    parserOptions?: { [option: string]: any } | undefined;
    plugins?: string[] | undefined;
    processor?: string | undefined;
    reportUnusedDisableDirectives?: boolean | undefined;
    settings?: { [name: string]: any } | undefined;
    rules?: { [rule: string]: any }
}

export interface PythonServiceOptions extends ServiceOptionsWithErrorCodes{
    configuration: { [name: string]: any }
}

export interface CssServiceOptions extends ServiceOptionsWithErrorMessages{
}

export interface ServiceOptionsMap {
    json: JsonServiceOptions,
    json5: JsonServiceOptions,
    typescript: TsServiceOptions,
    html: HtmlServiceOptions,
    yaml: YamlServiceOptions,
    php: PhpServiceOptions,
    xml: XmlServiceOptions,
    javascript: JavascriptServiceOptions,
    python: PythonServiceOptions,
    css: CssServiceOptions,
    less: CssServiceOptions,
    scss: CssServiceOptions,
    lua: LuaServiceOptions,
    [serviceName: string]: any
}

export type SupportedServices =
    "json"
    | "json5"
    | "typescript"
    | "css"
    | "html"
    | "yaml"
    | "php"
    | "xml"
    | "javascript"
    | "lua"
    | "less"
    | "scss"
    | "python";

export interface ProviderOptions {
    functionality: {
        hover: boolean,
        completion: {
            overwriteCompleters: boolean
        } | false,
        completionResolve: boolean,
        format: boolean,
        documentHighlights: boolean,
        signatureHelp: boolean,
        definition: boolean,
        typeDefinition: boolean,
        implementation: boolean,
        declaration: boolean,
        references: boolean,
        rename: boolean,
        prepareRename: boolean,
        codeAction: boolean,
        codeLens: boolean,
        documentSymbol: boolean,
        workspaceSymbol: boolean,
        foldingRange: boolean,
        selectionRange: boolean,
        documentLink: boolean,
        documentColor: boolean,
        colorPresentation: boolean,
        semanticTokens: boolean,
        inlayHint: boolean
    },
    markdownConverter?: MarkDownConverter
}

export type ServiceFeatures = {
    [feature in SupportedFeatures]?: boolean;
};

export type SupportedFeatures =
    "hover"
    | "completion"
    | "completionResolve"
    | "format"
    | "diagnostics"
    | "signatureHelp"
    | "documentHighlight"
    | "definition"
    | "typeDefinition"
    | "implementation"
    | "declaration"
    | "references"
    | "rename"
    | "prepareRename"
    | "codeAction"
    | "codeLens"
    | "documentSymbol"
    | "workspaceSymbol"
    | "foldingRange"
    | "selectionRange"
    | "documentLink"
    | "documentColor"
    | "colorPresentation"
    | "semanticTokens"
    | "inlayHint"

export interface ServiceConfig extends BaseConfig {
    className: string,
    type?: string,
    worker?: Worker,
    socket?: ReconnectingWebSocket | WebSocket,
    options?: ServiceOptions
}

export interface BaseConfig {
    initializationOptions?: ServiceOptions,
    options?: ServiceOptions,
    serviceInstance?: LanguageService,
    modes: string,
    className?: string,
    rootUri?: string | (() => string),
    workspaceFolders?: Array<any> | (() => Array<any>),
    features?: ServiceFeatures,
    module: () => any,
    id?: string
}

interface WebWorkerConnection {
    type: "webworker";
    worker: Worker;
}

interface SocketConnection {
    type: "socket";
    socket: WebSocket;
}

interface StdioConnection {
    type: "stdio";
    command: string;
}

interface IpcConnection {
    type: "ipc";
    ipcPath: string;
}

type ConnectionType = WebWorkerConnection | SocketConnection | StdioConnection | IpcConnection;
export type LanguageClientConfig = BaseConfig & ConnectionType;

export interface FilterDiagnosticsOptions {
    errorCodesToIgnore?: string[],
    errorCodesToTreatAsWarning?: string[]
    errorCodesToTreatAsInfo?: string[],
    errorMessagesToIgnore?: RegExp[],
    errorMessagesToTreatAsWarning?: RegExp[]
    errorMessagesToTreatAsInfo?: RegExp[]
}

export interface AceRangeData {
    start: {
        row: number,
        column: number
    },
    end: {
        row: number,
        column: number
    }
}

export type ServiceStruct = {
    name: string,
    script: string,
    className: string,
    modes: string,
    cdnUrl?: string
}
