import React from 'react';
import { FieldProp } from 'react-typed-form';
import { BlockTypeInput, Block, BlockFieldRenderers } from './types.js';

type Props$2 = {
    blockTypes: readonly BlockTypeInput[];
    field: FieldProp<Block[]>;
    renderers?: BlockFieldRenderers;
};
declare function BlocksField({ blockTypes, field, renderers }: Props$2): React.JSX.Element;

type Props$1 = {
    blockTypes: readonly BlockTypeInput[];
    field: FieldProp<Block[]>;
    renderers?: BlockFieldRenderers;
    /** Site origin for the preview iframe and postMessage target. */
    previewUrl: string;
    pagePath: string;
    previewContent: Record<string, unknown>;
    /** CMS paths that are global pages (footer, navigation, …). */
    globalPagePaths?: readonly string[];
    isSaving?: boolean;
    onPublish: () => void;
};
declare function PageEditor({ blockTypes, field, renderers, previewUrl, pagePath, previewContent, globalPagePaths, isSaving, onPublish, }: Props$1): React.JSX.Element;

type Props = {
    pageTitleField: FieldProp<string | null>;
    descriptionField: FieldProp<string | null>;
    imageField?: FieldProp<string | null>;
    renderImageField?: (field: FieldProp<string | null>) => React.ReactNode;
    imagePreviewUrl?: string;
    /** The site's favicon, shown next to the URL in the search preview (search
     * engines use the favicon here, not the social/OG image). */
    faviconUrl?: string;
    fallbackTitle: string;
    siteName?: string;
    isSaving?: boolean;
    onPublish: () => void;
};
declare function SeoEditor({ pageTitleField, descriptionField, imageField, renderImageField, imagePreviewUrl, faviconUrl, fallbackTitle, siteName, isSaving, onPublish, }: Props): React.JSX.Element;

export { BlocksField, PageEditor, SeoEditor };
