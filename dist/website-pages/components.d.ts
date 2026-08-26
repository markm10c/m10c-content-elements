import React from 'react';
import { FieldProp } from 'react-typed-form';
import { BlockTypeInput, Block, BlockFieldRenderers, BlockFieldPreviews } from './types.js';

/** Icons a consumer can swap for its own icon set. */
type ListCardIcons = {
    drag?: React.ReactNode;
    edit?: React.ReactNode;
};
type Props$2 = {
    blockTypes: readonly BlockTypeInput[];
    field: FieldProp<Block[]>;
    renderers?: BlockFieldRenderers;
    previews?: BlockFieldPreviews;
    icons?: ListCardIcons;
};
declare function BlocksField({ blockTypes, field, renderers, previews, icons, }: Props$2): React.JSX.Element;

type PreviewWidth = 'desktop' | 'tablet' | 'mobile';
type Props$1 = {
    blockTypes: readonly BlockTypeInput[];
    field: FieldProp<Block[]>;
    renderers?: BlockFieldRenderers;
    previews?: BlockFieldPreviews;
    icons?: ListCardIcons;
    /** Names for the preview's device sizes, e.g. 'Mobile website'. */
    deviceLabels?: Partial<Record<PreviewWidth, string>>;
    /** Site origin for the preview iframe and postMessage target. */
    previewUrl: string;
    pagePath: string;
    previewContent: Record<string, unknown>;
    /** CMS paths that are global pages (footer, navigation, …). */
    globalPagePaths?: readonly string[];
    isSaving?: boolean;
    onPublish: () => void;
};
declare function PageEditor({ blockTypes, field, renderers, previews, icons, deviceLabels, previewUrl, pagePath, previewContent, globalPagePaths, isSaving, onPublish, }: Props$1): React.JSX.Element;

type Props = {
    pageTitleField: FieldProp<string | null>;
    descriptionField: FieldProp<string | null>;
    /** Draws the text fields, for an app whose inputs look nothing like these. */
    renderers?: BlockFieldRenderers;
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
declare function SeoEditor({ pageTitleField, descriptionField, renderers, imageField, renderImageField, imagePreviewUrl, faviconUrl, fallbackTitle, siteName, isSaving, onPublish, }: Props): React.JSX.Element;

export { BlocksField, PageEditor, SeoEditor };
