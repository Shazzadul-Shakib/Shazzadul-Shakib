/** One description per portfolio collection; the manager renders everything from these. */
export type ResourceKey = 'skills' | 'projects' | 'experiences' | 'devInfo';

export type Values = Record<string, string | boolean>;
export type Item = Record<string, any> & { _id: string };

export interface FieldSpec {
  name: string;
  label: string;
  /** `list` is comma separated, `lines` is one entry per line. */
  type?: 'text' | 'textarea' | 'lines' | 'list' | 'number' | 'select' | 'checkbox' | 'image';
  options?: { value: string; label: string }[];
  optional?: boolean;
  half?: boolean;
  initial?: string | boolean;
}

export interface Resource {
  label: string;
  noun: string;
  note?: string;
  title: (item: Item) => string;
  summary: (item: Item) => string;
  fields: FieldSpec[];
}

const order: FieldSpec = { name: 'order', label: 'Display order', type: 'number', initial: '0', half: true };
const categories = ['Frontend', 'Backend', 'Tools'].map((v) => ({ value: v, label: v }));

export const resources: Record<ResourceKey, Resource> = {
  skills: {
    label: 'Skills',
    noun: 'skill',
    title: (i) => i.name,
    summary: (i) => [i.category, i.level].filter(Boolean).join(' · '),
    fields: [
      { name: 'name', label: 'Name' },
      { name: 'category', label: 'Category', type: 'select', options: categories, initial: 'Frontend', half: true },
      { name: 'level', label: 'Level', optional: true, half: true },
      order,
    ],
  },
  projects: {
    label: 'Projects',
    noun: 'project',
    title: (i) => i.title,
    summary: (i) => i.description,
    fields: [
      { name: 'title', label: 'Title' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'image', label: 'Image', type: 'image', optional: true },
      { name: 'tech', label: 'Technologies (comma separated)', type: 'list' },
      { name: 'liveUrl', label: 'Live URL', optional: true },
      { name: 'clientUrl', label: 'Client repo URL', optional: true },
      { name: 'serverUrl', label: 'Server repo URL', optional: true },
      order,
      { name: 'featured', label: 'Featured project', type: 'checkbox', initial: false },
    ],
  },
  experiences: {
    label: 'Experiences',
    noun: 'experience',
    title: (i) => i.role,
    summary: (i) => `${i.company} · ${i.period}`,
    fields: [
      { name: 'role', label: 'Role', half: true },
      { name: 'company', label: 'Company', half: true },
      { name: 'period', label: 'Period', half: true },
      { name: 'type', label: 'Type', initial: 'Full-time', half: true },
      { name: 'description', label: 'Description (one bullet per line)', type: 'lines' },
      { name: 'tech', label: 'Technologies (comma separated)', type: 'list' },
      order,
    ],
  },
  devInfo: {
    label: 'Dev card',
    noun: 'dev card field',
    note: 'Controls the developer.ts card in the hero section.',
    title: (i) => i.key,
    summary: (i) => (i.valueType === 'string' ? `'${i.value}'` : i.value),
    fields: [
      { name: 'key', label: 'Key' },
      { name: 'value', label: 'Value' },
      {
        name: 'valueType',
        label: 'Shown as',
        type: 'select',
        initial: 'string',
        half: true,
        options: [
          { value: 'string', label: 'Text (quoted)' },
          { value: 'raw', label: 'Raw (unquoted)' },
        ],
      },
      order,
      { name: 'visible', label: 'Visible on site', type: 'checkbox', initial: true },
    ],
  },
};

const split = (text: string, by: string) => text.split(by).map((s) => s.trim()).filter(Boolean);

export function toValues(fields: FieldSpec[], item?: Item): Values {
  return Object.fromEntries(
    fields.map(({ name, type, initial = '' }) => {
      const raw = item?.[name];
      if (type === 'checkbox') return [name, item ? Boolean(raw) : Boolean(initial)];
      if (raw === undefined || raw === null) return [name, initial];
      if (Array.isArray(raw)) return [name, raw.join(type === 'lines' ? '\n' : ', ')];
      return [name, String(raw)];
    }),
  );
}

export function toPayload(fields: FieldSpec[], values: Values) {
  return Object.fromEntries(
    fields.map(({ name, type }) => {
      const value = values[name];
      if (type === 'checkbox') return [name, Boolean(value)];
      const text = String(value).trim();
      if (type === 'number') return [name, Number(text) || 0];
      if (type === 'list') return [name, split(text, ',')];
      if (type === 'lines') return [name, split(text, '\n')];
      return [name, text];
    }),
  );
}
