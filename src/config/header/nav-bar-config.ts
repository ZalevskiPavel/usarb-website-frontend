export interface NavItem {
  id: string;
  href?: string;
  i18nKey: string;
  children?: NavItem[];
}

type RawNavItem = Omit<NavItem, 'i18nKey' | 'children'> & { children?: RawNavItem[] };

const rawNavigation: RawNavItem[] = [
  { id: 'about', href: '/about' },
  {
        id: 'news',

        href: '/news',
     
        children: [
            {
                id: 'vacant-jobs',
     
                href: 'news/vacant-jobs'
            },
            {
                id: 'international',
           
                href: 'news/international'
            },
            {
                id: 'research',
         
                href: 'news/research'
            }
        ]
    },
  {
    id: 'faculties',
    href: '/faculties',
    children: [
      {
        id: 'litere',
        href: '/faculties/litere',
        children: [
          { id: 'licenta-litere', href: '/faculties/litere#licenta' },
          { id: 'master-litere', href: '/faculties/litere#master' },
        ],
      },
      {
        id: 'reale',
        href: '/faculties/reale',
        children: [
          { id: 'licenta-reale', href: '/faculties/reale#licenta' },
          { id: 'master-reale', href: '/faculties/reale#master' },
        ],
      },
      {
        id: 'drept',
        href: '/faculties/drept',
        children: [
          { id: 'licenta-drept', href: '/faculties/drept#licenta' },
          { id: 'master-drept', href: '/faculties/drept#master' },
        ],
      },
      {
        id: 'arte',
        href: '/faculties/arte',
        children: [
          { id: 'licenta-arte', href: '/faculties/arte#licenta' },
          { id: 'master-arte', href: '/faculties/arte#master' },
        ],
      },
    ],
  },
  { id: 'contacts', href: '/contacts' },
];

function withI18nKeys(items: RawNavItem[], parentKey?: string): NavItem[] {
  return items.map(({ children, ...item }) => {
    const i18nKey = parentKey ? `${parentKey}.children.${item.id}` : item.id;
    return {
      ...item,
      i18nKey,
      ...(children && { children: withI18nKeys(children, i18nKey) }),
    };
  });
}

export const navigationData: NavItem[] = withI18nKeys(rawNavigation);
