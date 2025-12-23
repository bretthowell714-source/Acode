import * as lsp from "vscode-languageserver-protocol";
import {mergeObjects} from "../utils";
import {TextDocument} from "vscode-languageserver-textdocument";
import {FilterDiagnosticsOptions, LanguageService, ServiceConfig,
ServiceOptions, LanguageClientConfig} from "../types/language-service";

export abstract class BaseService<OptionsType extends ServiceOptions = ServiceOptions> implements LanguageService {
    abstract $service;
    mode: string;
    documents: { [sessionID: string]: TextDocument } = {};
    options: { [sessionID: string]: OptionsType } = {};
    globalOptions: OptionsType = {} as OptionsType;
    serviceData: ServiceConfig | LanguageClientConfig;
    serviceCapabilities: lsp.ServerCapabilities = {};

    protected constructor(mode: string) {
        this.mode = mode;
    }

    addDocument(document: lsp.TextDocumentItem) {
        this.documents[document.uri] = TextDocument.create(document.uri, document.languageId, document.version,
            (document as lsp.TextDocumentItem).text)
        //TODO:
        /*if (options)
            this.setSessionOptions(sessionID, options);*/
    }

    getDocument(uri: string): TextDocument {
        return this.documents[uri];
    }

    removeDocument(document: lsp.TextDocumentIdentifier) {
        delete this.documents[document.uri];
        if (this.options[document.uri]) {
            delete this.options[document.uri];
        }
    }

    getDocumentValue(uri: string): string | undefined {
        return this.getDocument(uri)?.getText();
    }

    setValue(identifier: lsp.VersionedTextDocumentIdentifier, value: string) {
        let document = this.getDocument(identifier.uri);
        if (document) {
            document = TextDocument.create(document.uri, document.languageId, document.version, value);
            this.documents[document.uri] = document;
        }
    }

    setGlobalOptions(options: OptionsType) {
        this.globalOptions = options ?? {} as OptionsType;
    }

    setOptions(sessionID: string, options: OptionsType, merge = false) {
        this.options[sessionID] = merge ? mergeObjects(options, this.options[sessionID]) : options;
    }

    getOption<T extends keyof OptionsType>(sessionID: string, optionName: T): OptionsType[T] {
        if (this.options[sessionID] && this.options[sessionID][optionName]) {
            return this.options[sessionID][optionName];
        } else {
            return this.globalOptions[optionName];
        }
    }

    applyDeltas(identifier: lsp.VersionedTextDocumentIdentifier, deltas: lsp.TextDocumentContentChangeEvent[]) {
        let document = this.getDocument(identifier.uri);
        if (document)
            TextDocument.update(document, deltas, identifier.version);
    }

    async doComplete(document, position: lsp.Position): Promise<lsp.CompletionItem[] | lsp.CompletionList | null> {
        return null;
    }

    async doHover(document, position: lsp.Position): Promise<lsp.Hover | null> {
        return null;
    }

    async doResolve(item: lsp.CompletionItem): Promise<lsp.CompletionItem | null> {
        return null;
    }

    async doValidation(document: lsp.TextDocumentIdentifier): Promise<lsp.Diagnostic[]> {
        return [];
    }

    format(document, range: lsp.Range, options: lsp.FormattingOptions): Promise<lsp.TextEdit[]> {
        return Promise.resolve([]);
    }
    
    dispose() {}

    async provideSignatureHelp(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.SignatureHelp | null> {
        return null;
    }

    async findDocumentHighlights(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.DocumentHighlight[]> {
        return [];
    }

    // Navigation capabilities
    async findDefinition(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null> {
        return null;
    }

    async findTypeDefinition(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null> {
        return null;
    }

    async findImplementation(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null> {
        return null;
    }

    async findDeclaration(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Definition | lsp.LocationLink[] | null> {
        return null;
    }

    async findReferences(document: lsp.TextDocumentIdentifier, position: lsp.Position, context: lsp.ReferenceContext): Promise<lsp.Location[] | null> {
        return null;
    }

    // Code manipulation capabilities
    async doRename(document: lsp.TextDocumentIdentifier, position: lsp.Position, newName: string): Promise<lsp.WorkspaceEdit | null> {
        return null;
    }

    async prepareRename(document: lsp.TextDocumentIdentifier, position: lsp.Position): Promise<lsp.Range | { range: lsp.Range; placeholder: string } | null> {
        return null;
    }

    async getCodeActions(document: lsp.TextDocumentIdentifier, range: lsp.Range, context: lsp.CodeActionContext): Promise<(lsp.Command | lsp.CodeAction)[] | null> {
        return null;
    }

    async resolveCodeAction(codeAction: lsp.CodeAction): Promise<lsp.CodeAction> {
        return codeAction;
    }

    // Document structure capabilities
    async getDocumentSymbols(document: lsp.TextDocumentIdentifier): Promise<lsp.SymbolInformation[] | lsp.DocumentSymbol[] | null> {
        return null;
    }

    async getWorkspaceSymbols(query: string): Promise<lsp.SymbolInformation[] | lsp.WorkspaceSymbol[] | null> {
        return null;
    }

    async getFoldingRanges(document: lsp.TextDocumentIdentifier): Promise<lsp.FoldingRange[] | null> {
        return null;
    }

    async getSelectionRanges(document: lsp.TextDocumentIdentifier, positions: lsp.Position[]): Promise<lsp.SelectionRange[] | null> {
        return null;
    }

    async getDocumentLinks(document: lsp.TextDocumentIdentifier): Promise<lsp.DocumentLink[] | null> {
        return null;
    }

    async resolveDocumentLink(link: lsp.DocumentLink): Promise<lsp.DocumentLink> {
        return link;
    }

    // Visual capabilities
    async getCodeLenses(document: lsp.TextDocumentIdentifier): Promise<lsp.CodeLens[] | null> {
        return null;
    }

    async resolveCodeLens(codeLens: lsp.CodeLens): Promise<lsp.CodeLens> {
        return codeLens;
    }

    async getDocumentColors(document: lsp.TextDocumentIdentifier): Promise<lsp.ColorInformation[] | null> {
        return null;
    }

    async getColorPresentations(document: lsp.TextDocumentIdentifier, color: lsp.Color, range: lsp.Range): Promise<lsp.ColorPresentation[] | null> {
        return null;
    }

    // Semantic tokens (advanced syntax highlighting)
    async getSemanticTokens(document: lsp.TextDocumentIdentifier): Promise<lsp.SemanticTokens | null> {
        return null;
    }

    async getSemanticTokensRange(document: lsp.TextDocumentIdentifier, range: lsp.Range): Promise<lsp.SemanticTokens | null> {
        return null;
    }

    async getSemanticTokensDelta(document: lsp.TextDocumentIdentifier, previousResultId: string): Promise<lsp.SemanticTokens | lsp.SemanticTokensDelta | null> {
        return null;
    }

    // Inline capabilities
    async getInlayHints(document: lsp.TextDocumentIdentifier, range: lsp.Range): Promise<lsp.InlayHint[] | null> {
        return null;
    }

    async resolveInlayHint(inlayHint: lsp.InlayHint): Promise<lsp.InlayHint> {
        return inlayHint;
    }

    get optionsToFilterDiagnostics(): FilterDiagnosticsOptions {
        return {
            errorCodesToIgnore: this.globalOptions.errorCodesToIgnore ?? [],
            errorCodesToTreatAsWarning: this.globalOptions.errorCodesToTreatAsWarning ?? [],
            errorCodesToTreatAsInfo: this.globalOptions.errorCodesToTreatAsInfo ?? [],
            errorMessagesToIgnore: this.globalOptions.errorMessagesToIgnore ?? [],
            errorMessagesToTreatAsWarning: this.globalOptions.errorMessagesToTreatAsWarning ?? [],
            errorMessagesToTreatAsInfo: this.globalOptions.errorMessagesToTreatAsInfo ?? [],
        }
    }

}
