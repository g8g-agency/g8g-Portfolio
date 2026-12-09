import type { Block } from 'payload'

/**
 * Custom Payload Lexical editorial blocks for G8G Journal articles.
 * Supports uploaded images, comparison tables, structured charts,
 * process diagrams, infographics, and callout boxes.
 */
export const EditorialImageBlock: Block = {
  slug: 'editorialImage',
  labels: {
    singular: 'Editorial Image',
    plural: 'Editorial Images',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Optional caption displayed beneath the image.',
      },
    },
    {
      name: 'altOverride',
      type: 'text',
      admin: {
        description: 'Optional alt text override (falls back to Media alt text).',
      },
    },
    {
      name: 'aspect',
      type: 'select',
      defaultValue: '16/9',
      options: [
        { label: 'Widescreen (16:9)', value: '16/9' },
        { label: 'Editorial (4:3)', value: '4/3' },
        { label: 'Natural Aspect', value: 'natural' },
      ],
    },
    {
      name: 'isIllustrative',
      type: 'checkbox',
      defaultValue: false,
      label: 'Mark as illustrative visual',
    },
  ],
}

export const ComparisonTableBlock: Block = {
  slug: 'comparisonTable',
  labels: {
    singular: 'Comparison Table',
    plural: 'Comparison Tables',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'isIllustrative',
      type: 'checkbox',
      defaultValue: false,
      label: 'Mark as illustrative example',
    },
    {
      name: 'columns',
      type: 'array',
      minRows: 2,
      maxRows: 6,
      required: true,
      fields: [
        {
          name: 'header',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'rows',
      type: 'array',
      minRows: 1,
      required: true,
      fields: [
        {
          name: 'cells',
          type: 'array',
          minRows: 2,
          maxRows: 6,
          required: true,
          fields: [
            {
              name: 'value',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Explanatory note or source attribution shown below the table.',
      },
    },
  ],
}

export const EditorialChartBlock: Block = {
  slug: 'editorialChart',
  labels: {
    singular: 'Data Chart',
    plural: 'Data Charts',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'chartType',
      type: 'select',
      required: true,
      defaultValue: 'bar',
      options: [
        { label: 'Bar Chart', value: 'bar' },
        { label: 'Line Chart', value: 'line' },
        { label: 'Pie Chart', value: 'pie' },
        { label: 'Comparison Diagram', value: 'comparison' },
      ],
    },
    {
      name: 'unit',
      type: 'text',
      admin: {
        description: 'Optional unit suffix such as %, hrs, or pts.',
      },
    },
    {
      name: 'isIllustrative',
      type: 'checkbox',
      defaultValue: true,
      label: 'Illustrative example (check when values are illustrative rather than measured data)',
    },
    {
      name: 'dataPoints',
      type: 'array',
      minRows: 2,
      maxRows: 12,
      required: true,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'value',
          type: 'number',
          required: true,
        },
        {
          name: 'secondaryValue',
          type: 'number',
          admin: {
            description: 'Optional second series value for comparison diagrams.',
          },
        },
        {
          name: 'note',
          type: 'text',
        },
      ],
    },
    {
      name: 'primarySeriesLabel',
      type: 'text',
      defaultValue: 'Primary',
    },
    {
      name: 'secondarySeriesLabel',
      type: 'text',
      defaultValue: 'Baseline',
    },
    {
      name: 'source',
      type: 'text',
      admin: {
        description: 'Source attribution (or state "Illustrative G8G editorial model").',
      },
    },
    {
      name: 'explanation',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Accessible text summary explaining what the chart shows.',
      },
    },
  ],
}

export const ProcessDiagramBlock: Block = {
  slug: 'processDiagram',
  labels: {
    singular: 'Process Diagram',
    plural: 'Process Diagrams',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'steps',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      required: true,
      fields: [
        {
          name: 'stepNumber',
          type: 'text',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}

export const InfographicBlock: Block = {
  slug: 'infographic',
  labels: {
    singular: 'Infographic Summary',
    plural: 'Infographic Summaries',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
    },
    {
      name: 'isIllustrative',
      type: 'checkbox',
      defaultValue: false,
      label: 'Mark as illustrative framework',
    },
    {
      name: 'items',
      type: 'array',
      minRows: 2,
      maxRows: 8,
      required: true,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'highlight',
          type: 'text',
          required: true,
        },
        {
          name: 'detail',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'source',
      type: 'text',
    },
    {
      name: 'explanation',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Plain-text explanation of the infographic for accessibility.',
      },
    },
  ],
}

export const CalloutBlock: Block = {
  slug: 'callout',
  labels: {
    singular: 'Callout / Key Takeaway',
    plural: 'Callouts / Key Takeaways',
  },
  fields: [
    {
      name: 'variant',
      type: 'select',
      defaultValue: 'takeaway',
      options: [
        { label: 'Key Takeaway', value: 'takeaway' },
        { label: 'Practical Tip', value: 'tip' },
        { label: 'Editorial Note', value: 'note' },
        { label: 'Illustrative Example', value: 'illustrative' },
      ],
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'body',
      type: 'textarea',
      required: true,
    },
  ],
}

export const EDITORIAL_BLOCKS: Block[] = [
  EditorialImageBlock,
  ComparisonTableBlock,
  EditorialChartBlock,
  ProcessDiagramBlock,
  InfographicBlock,
  CalloutBlock,
]
