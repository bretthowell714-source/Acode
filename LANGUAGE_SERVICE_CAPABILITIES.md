# Language Service Capabilities Expansion

This document describes the expanded capabilities added to the Acode language service system.

## Overview

The Acode language client now supports a comprehensive set of Language Server Protocol (LSP) features, providing a modern IDE experience for Android developers.

## New Capabilities Added

### Navigation Capabilities

1. **Definition** (`findDefinition`)
   - Jump to where a symbol is defined
   - Supports both simple definitions and location links

2. **Type Definition** (`findTypeDefinition`)
   - Navigate to the type definition of a symbol
   - Useful for understanding complex type hierarchies

3. **Implementation** (`findImplementation`)
   - Find all implementations of an interface or abstract class
   - Essential for object-oriented programming

4. **Declaration** (`findDeclaration`)
   - Go to the declaration of a symbol
   - Distinct from definition in languages like C/C++

5. **References** (`findReferences`)
   - Find all references to a symbol throughout the workspace
   - Includes declaration references based on context

### Code Manipulation Capabilities

6. **Rename** (`doRename`)
   - Rename symbols across all files in the workspace
   - Maintains code integrity through intelligent refactoring

7. **Prepare Rename** (`prepareRename`)
   - Validates that a rename operation is possible
   - Provides the range and placeholder for rename UI

8. **Code Actions** (`getCodeActions`, `resolveCodeAction`)
   - Quick fixes for diagnostics
   - Refactoring operations
   - Source actions (organize imports, etc.)

### Document Structure Capabilities

9. **Document Symbols** (`getDocumentSymbols`)
   - Provides an outline view of the current document
   - Shows classes, functions, variables, etc.

10. **Workspace Symbols** (`getWorkspaceSymbols`)
    - Search for symbols across the entire workspace
    - Fast symbol navigation

11. **Folding Ranges** (`getFoldingRanges`)
    - Code folding support
    - Collapse/expand code regions

12. **Selection Ranges** (`getSelectionRanges`)
    - Smart selection expansion
    - Semantic understanding of code structure

13. **Document Links** (`getDocumentLinks`, `resolveDocumentLink`)
    - Clickable links in documents
    - Navigate to files, URLs, etc.

### Visual Capabilities

14. **Code Lenses** (`getCodeLenses`, `resolveCodeLens`)
    - Inline actionable information
    - Show references, implementations, test runners, etc.

15. **Document Colors** (`getDocumentColors`, `getColorPresentations`)
    - Color decorators for CSS/styling languages
    - Color picker integration

### Advanced Features

16. **Semantic Tokens** (`getSemanticTokens`, `getSemanticTokensRange`, `getSemanticTokensDelta`)
    - Advanced syntax highlighting
    - Context-aware token classification
    - Incremental updates for performance

17. **Inlay Hints** (`getInlayHints`, `resolveInlayHint`)
    - Inline parameter names
    - Type annotations
    - Other contextual information

## Implementation Details

### Interface Updates

- **LanguageService interface**: Extended with 24 new methods
- **BaseService class**: Default implementations for all new methods
- **SupportedFeatures type**: Added 17 new feature flags
- **ProviderOptions interface**: Updated functionality object with all new features

### Default Behavior

All new methods in `BaseService` return `null` or pass through their input by default. This allows:

1. Backward compatibility with existing language services
2. Incremental implementation of features
3. Graceful fallback when features are not supported

### Feature Flags

Each new capability can be toggled individually via the `ServiceFeatures` type:

```typescript
{
  definition: true,
  references: true,
  rename: true,
  codeAction: true,
  // ... etc
}
```

## Language Support

These capabilities are available for all supported languages:

- TypeScript/JavaScript
- HTML
- CSS/SCSS/LESS
- JSON/JSON5
- YAML
- XML
- PHP
- Python
- Lua

Actual availability depends on each language service's implementation.

## Benefits

1. **Enhanced Developer Experience**: Modern IDE features on Android
2. **Improved Productivity**: Faster navigation and refactoring
3. **Better Code Understanding**: Semantic highlighting and symbols
4. **Extensibility**: Easy to add new language-specific implementations
5. **Standards Compliance**: Full LSP specification support

## Next Steps

To utilize these capabilities:

1. Update individual language services to implement desired features
2. Configure provider options to enable features for each language
3. Update UI components to surface new capabilities to users

## References

- [Language Server Protocol Specification](https://microsoft.github.io/language-server-protocol/)
- [VS Code Language Extensions](https://code.visualstudio.com/api/language-extensions/overview)
