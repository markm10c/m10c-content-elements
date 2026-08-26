type SimpleFieldKind = 'text' | 'textarea' | 'richtext' | 'markdown' | 'image';
type SimpleField = {
    kind: SimpleFieldKind;
    label?: string;
    /** Marks the label with an asterisk. */
    required?: boolean;
    maxLength?: number;
    /** Markdown feature flags, e.g. ['bold', 'italic', 'lists', 'links'] */
    features?: string[];
};
type ListField = {
    kind: 'list';
    label?: string;
    /** Marks the label with an asterisk. */
    required?: boolean;
    itemLabel?: string;
    minItems?: number;
    maxItems?: number;
    /**
     * `inline` lists every item's fields one after another, and items can only be
     * edited. `cards` shows each item as a summary card that opens a dialog to
     * edit, and lets an admin add and delete items.
     */
    variant?: 'inline' | 'cards';
    /**
     * Sibling fields of the same block to render under this list's heading, e.g.
     * a subtitle that introduces the items. They are skipped where they would
     * otherwise appear in the block.
     */
    headerFieldKeys?: string[];
    /**
     * Placeholders an admin can type into this list's fields, listed at the top
     * of the dialog that edits an item.
     */
    variables?: {
        token: string;
        description: string;
    }[];
    itemFields: Record<string, SimpleField>;
};
type BlockTypeField = SimpleField | ListField;
type BlockType = {
    key: string;
    label: string;
    /** Hides the block's heading, for a block whose single field is titled. */
    hideLabel?: boolean;
    fields: Record<string, BlockTypeField>;
};
/**
 * Boundary type for the `blockTypes` prop. Consumers pass block types straight
 * from their generated `/block-types` endpoint, whose schema can't express the
 * rich `fields` metadata (it commonly generates as `string[]`). We accept the
 * structural minimum here and narrow `fields` to `BlockType` internally, so
 * consumers never need to cast or import `BlockType`.
 */
type BlockTypeInput = {
    key: string;
    label: string;
    fields: unknown;
};
type Block = {
    type: string;
    data: Record<string, unknown>;
};
type BlockFieldRendererProps = {
    name: string;
    label: string;
    value: string | null;
    /** The formats the field's schema allows, e.g. ['bold', 'link']. */
    features?: string[];
    onChange: (value: string | null) => void;
};
type BlockFieldRenderer = (props: BlockFieldRendererProps) => React.ReactNode;
type BlockFieldRenderers = Partial<Record<SimpleFieldKind | string, BlockFieldRenderer>>;
/**
 * Draws a field's saved value inside a card summary, e.g. the icon a slug
 * names. Without one the value is shown as text.
 */
type BlockFieldPreview = (value: string | null) => React.ReactNode;
type BlockFieldPreviews = Partial<Record<SimpleFieldKind | string, BlockFieldPreview>>;

export type { Block, BlockFieldPreview, BlockFieldPreviews, BlockFieldRenderer, BlockFieldRendererProps, BlockFieldRenderers, BlockType, BlockTypeField, BlockTypeInput, ListField, SimpleField, SimpleFieldKind };
